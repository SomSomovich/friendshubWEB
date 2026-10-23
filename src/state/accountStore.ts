import { createStore, type StoreApi } from 'zustand/vanilla'
import { listConversations } from '../api/conversations'
import { uploadAll } from '../attachments/send'
import { mergeBotMessages } from '../utils/botMessages'
import { handleCallSignal } from '../calls/incoming'
import {
  buildLocalMessageRecord,
  resolveDirectPeer,
  sendGroupMessage,
  sendMessage as sendDirectMessage,
  sendToSaved as sendSavedMessage,
  type MessageDraft,
  type SendOptions,
} from '../crypto/send'
import { loadSavedHistory, type SavedHistoryPage } from '../crypto/saved'
import { i18n } from '../i18n'
import { saveAccount } from '../storage/accounts'
import { listConversations as readConversations, saveConversations } from '../storage/conversations'
import type { ConversationRecord, MessageRecord } from '../storage/db'
import { loadHistoryCursors, markConversationRead } from '../storage/read_state'
import {
  deleteMessage,
  getMessage,
  getMessageByMessageId,
  getMessages,
  saveMessage,
  updateMessage,
  updateServerTimestamp,
} from '../storage/messages'
import type { BotMessage } from '../api/bots'
import type { Account, Envelope } from '../types'
import { nowSeconds } from '../utils/time'
import { uuidV7 } from '../utils/uuid'
import { assertActiveClientAccount, getActiveClientOrNull, requireActiveClient } from '../ws/activeClient'
import { clearIdentityChanges, type IdentityChange } from '../wasm'
import type { PresenceEvent, ConversationUpdatedEvent } from '../ws/events'
import { TYPING_TTL_SECONDS, withTyping, type TypingState } from '../utils/typing'
import { applyReceivedEnvelope, mergeById } from './applyEnvelope'
import { enqueueWithPlaceholder, listOutbox, removeFromOutbox, runOutboxFlush, setOutboxMessageId } from './outbox'
import { usePendingVoiceStore, type PendingVoiceNote } from './pendingVoiceStore'
import { useUiStore } from './uiStore'

/**
 * Everything one account knows: its conversation list, the open message window,
 * presence, typing indicators and the send/receive actions.
 *
 * One store per account, created on demand and never shared — the point of the
 * multi-account model (brief §8) is that accounts cannot see each other. The
 * store holds no React state and touches no DOM, so it also runs in Node.
 */

const MESSAGE_PAGE_SIZE = 50

type BotMessageMutation =
  | { kind: 'edit'; text: string; replyMarkup: string | null; editedAt: number }
  | { kind: 'delete'; deletedAt: number }

export type AccountStoreState = {
  accountId: string
  /**
   * The full record, token included: screens need the avatar, the FH number and
   * the session for API calls, and reaching for IndexedDB on every render would
   * be worse than keeping it here.
   */
  account: Account
  conversationVersions: Record<string, number>
  conversations: ConversationRecord[]
  /** The open conversation's window, newest first. */
  messages: MessageRecord[]
  activeConversationId: string | null
  /** Latest presence per peer account id. */
  presence: Record<string, PresenceEvent>
  /**
   * Conversation id → account id → unix seconds until which that account is
   * typing. Per account rather than per conversation because a group can have
   * several people typing at once, and the header says something different when
   * it does.
   */
  typing: TypingState
  /**
   * Conversation id → account id → the newest `server_timestamp` that account
   * has read up to. Server state, mirrored here so a tick redraws from one
   * source rather than from whatever the last request happened to return.
   */
  readMarkers: Record<string, Record<string, number>>
  /**
   * Bot threads, newest last. A bot is not a conversation — it has no members,
   * no envelopes and no conversation id — so its history is kept apart, keyed by
   * the bot it belongs to.
   */
  botThreads: Record<string, BotMessage[]>
  /** Live edits/deletes received before the corresponding history page. */
  botMessageMutations: Record<string, BotMessageMutation>
  /** Raw HTTP page boundaries are independent of decrypted message rows. */
  savedHistory: Record<string, Pick<SavedHistoryPage, 'cursor' | 'hasOlder'>>
  /** Unacknowledged peer identity changes; cleared by `acknowledgeIdentityChanges`. */
  identityChanges: IdentityChange[]
  /**
   * Bumped whenever a message is written — received or sent — including for
   * conversations that are not open: the chat list watches it to refresh rows
   * and their order.
   */
  messagesVersion: number
  /** Bumped when another device changes folders or scheduled messages. */
  foldersVersion: number
  scheduledVersion: number
  loadingConversations: boolean
  loadingMessages: boolean
  /**
   * True while older messages may still exist behind the open window — the
   * transcript uses it to decide whether scrolling up should ask for more.
   */
  hasOlder: boolean
  sending: boolean
  error: string | null
  historyError: string | null
}

export type AccountActions = {
  loadConversations: () => Promise<boolean>
  openConversation: (conversationId: string) => Promise<void>
  /** Stops treating a conversation as open, so late envelopes do not touch it. */
  closeConversation: (conversationId: string) => void
  loadOlderMessages: () => Promise<void>
  sendText: (plaintext: string, sendAt?: number) => Promise<void>
  /**
   * Sends a whole draft — text, replies, attachments.
   *
   * `sendText` is the one-field shorthand for it. Nothing here queues: an
   * attachment has to be uploaded first, which needs a connection by definition.
   */
  sendDraft: (draft: MessageDraft, conversationId?: string) => Promise<void>
  sendToSaved: (plaintext: string) => Promise<void>
  /**
   * Sends a finished recording, which appears in the chat before it is uploaded.
   *
   * A voice note is a local file first and a message second, so the row is
   * written immediately — marked `sending`, drawing the recording out of
   * `pendingVoiceStore` — and replaced by the real one when the upload lands.
   * Releasing the microphone used to put nothing on screen at all, so a slow
   * upload and a failed one looked exactly alike.
   */
  sendVoice: (blob: Blob, name: string) => Promise<void>
  /** Retries one failed local voice note while its recording remains in memory. */
  retryVoice: (message: MessageRecord) => Promise<void>
  /** Sends whatever was queued while the connection was down. */
  flushOutbox: () => Promise<void>
  applyEnvelope: (envelope: Envelope) => Promise<void>
  /** Records the server's stamp for envelopes this device uploaded. */
  applyReceipt: (envelopeIds: string[], serverTimestamps: number[]) => Promise<void>
  /**
   * Moves this device's read marker in a conversation, and tells the list.
   *
   * A row's unread badge is counted in IndexedDB against that marker, so moving
   * it changes a row even though no message was written — which is why this has
   * to bump the same counter a new message does. Without that the badge sits
   * there until something else happens to refresh the list, which is exactly
   * what made "open the conversation and read it" leave a "1" behind.
   */
  markRead: (conversationId: string, at?: number) => Promise<void>
  conversationUpdated: (event: ConversationUpdatedEvent) => void
  setPresence: (event: PresenceEvent) => void
  /** Records that `accountId` is typing in a conversation, for a few seconds. */
  setTyping: (conversationId: string, accountId: string) => void
  /** Moves one account's read marker, from a live frame or from the endpoint. */
  setReadMarker: (conversationId: string, accountId: string, lastReadAt: number) => void
  /** Merges a `GET /reads` snapshot without moving live markers backwards. */
  applyReadMarkers: (conversationId: string, markers: Record<string, number>) => void
  /** Replaces a bot thread with its history. */
  setBotThread: (botId: string, messages: BotMessage[]) => void
  /** Adds one message to a bot thread, keeping the order by creation time. */
  appendBotMessage: (botId: string, message: BotMessage) => void
  editBotMessage: (messageId: string, text: string, replyMarkup: string | null, editedAt: number) => void
  deleteBotMessage: (messageId: string, deletedAt: number) => void
  /** Applies a local change to one message in the open window and in storage. */
  patchMessage: (envelopeId: string, patch: Partial<MessageRecord>) => Promise<void>
  /** Drops one message from the open window and from storage. */
  removeMessage: (envelopeId: string) => Promise<void>
  /** Empties the open window for a conversation whose local history was wiped. */
  dropConversationMessages: (conversationId: string) => void
  /** Persists a change to the account's own record, e.g. a new username. */
  updateAccount: (patch: Partial<Account>) => Promise<void>
  /** Replaces the credentials used by this existing store without losing its history. */
  refreshAccountContext: (account: Account) => void
  acknowledgeIdentityChanges: () => Promise<void>
  reset: () => void
}

export type AccountStore = AccountStoreState & { actions: AccountActions }


export function createAccountStore(initialAccount: Account): StoreApi<AccountStore> {
  // Actions close over this binding. A successful re-login updates it in place
  // at the store level, while ordinary registry lookups leave it untouched.
  let account = initialAccount
  const initialState: AccountStoreState = {
    accountId: account.id,
    account,
    conversations: [],
    conversationVersions: {},
    messages: [],
    activeConversationId: null,
    presence: {},
    typing: {},
    readMarkers: {},
    botThreads: {},
    botMessageMutations: {},
    savedHistory: {},
    identityChanges: [],
    messagesVersion: 0,
    foldersVersion: 0,
    scheduledVersion: 0,
    loadingConversations: false,
    loadingMessages: false,
    hasOlder: false,
    sending: false,
    error: null,
    historyError: null,
  }

  return createStore<AccountStore>((set, get) => ({
    ...initialState,

    actions: {
      async loadConversations() {
        // The stored list first — it is what the chat list can render without a
        // round trip — then the server's answer replaces it. Private groups and
        // channels are deliberately omitted until this session confirms current
        // membership; an IndexedDB row can outlive that membership.
        set({ loadingConversations: true })
        try {
          const cached = await readConversations(account.id)
          if (get().conversations.length === 0) {
            set({ conversations: cached.filter((conversation) => conversation.kind === 'direct' || conversation.kind === 'saved') })
          }
          const fetched = await listConversations(account)
          const records = fetched.map((conversation) => ({ ...conversation, accountId: account.id }))
          await saveConversations(records)
          set({ conversations: records, loadingConversations: false, error: null })
          return true
        } catch (error) {
          // A failed membership sync cannot validate cached private rows.
          set({
            conversations: get().conversations.filter((conversation) => conversation.kind === 'direct' || conversation.kind === 'saved'),
            loadingConversations: false,
            error: describe(error),
          })
          return false
        }
      },

      async openConversation(conversationId) {
        const fromSaved = isSaved(conversationId, get())
        set({
          activeConversationId: conversationId,
          loadingMessages: true,
          messages: [],
          hasOlder: false,
          historyError: null,
          savedHistory: fromSaved ? { ...get().savedHistory, [conversationId]: { cursor: null, hasOlder: true } } : get().savedHistory,
        })

        try {
          let messages = await getMessages(account.id, conversationId, { limit: MESSAGE_PAGE_SIZE })
          let hasOlder = messages.length >= MESSAGE_PAGE_SIZE
          let history: SavedHistoryPage | null = null

          // Saved history lives on the server: this device may never have
          // received those envelopes, so an empty window is filled from there —
          // and, when its history was cleared locally, only from before the
          // point it was cleared at.
          if (messages.length === 0 && fromSaved) {
            const cursors = await loadHistoryCursors(account.id)
            history = await loadSavedHistory(account, { before: cursors[conversationId] })
            messages = history.messages
            hasOlder = history.hasOlder
          } else if (fromSaved) {
            // Local rows may have come from another device; the HTTP boundary
            // starts independently when the local backlog is exhausted.
            hasOlder = true
          }

          // The window may have moved on while the read was in flight (the user
          // opened another conversation, or went back to the list).
          if (get().activeConversationId !== conversationId) {
            return
          }
          set({ messages: mergeById(messages, get().messages), hasOlder, loadingMessages: false,
            savedHistory: history ? { ...get().savedHistory, [conversationId]: { cursor: history.cursor, hasOlder: history.hasOlder } } : get().savedHistory,
            identityChanges: history?.identityChanges.length ? history.identityChanges : get().identityChanges,
            historyError: history?.unavailable ? i18n.t('chat.historyUnavailable', { count: history.unavailable }) : null,
            error: history?.unavailable ? i18n.t('chat.historyUnavailable', { count: history.unavailable }) : null })
        } catch (error) {
          if (get().activeConversationId === conversationId) set({ loadingMessages: false, historyError: describe(error), error: describe(error) })
        }
      },

      closeConversation(conversationId) {
        if (get().activeConversationId !== conversationId) {
          return
        }
        set({ activeConversationId: null, messages: [], loadingMessages: false, historyError: null })
      },

      async loadOlderMessages() {
        const { activeConversationId, messages } = get()
        const oldest = messages[messages.length - 1]
        if (get().loadingMessages || activeConversationId === null || (oldest === undefined && !isSaved(activeConversationId, get()))) {
          return
        }

        set({ loadingMessages: true, historyError: null })
        let cachedOlder: MessageRecord[] = []
        try {
          const fromSaved = isSaved(activeConversationId, get())
          cachedOlder = oldest ? await getMessages(account.id, activeConversationId, {
            before: { timestamp: oldest.clientTimestamp, envelopeId: oldest.envelopeId }, limit: MESSAGE_PAGE_SIZE,
          }) : []
          let older = cachedOlder
          let hasOlder = older.length >= MESSAGE_PAGE_SIZE
          let history: SavedHistoryPage | null = null
          const previous = get().savedHistory[activeConversationId]
          if (fromSaved && !hasOlder && (previous?.hasOlder ?? true)) {
            const cursors = previous?.cursor ? null : await loadHistoryCursors(account.id)
            history = await loadSavedHistory(account, previous?.cursor ?? { before: cursors?.[activeConversationId] })
            older = mergeById(older, history.messages)
            hasOlder = history.hasOlder
          }

          if (get().activeConversationId !== activeConversationId) {
            return
          }
          set({
            messages: mergeById(older, get().messages),
            // A short page is the end of the history; an empty one means the
            // caller asked once too often, which is the normal way this stops.
            hasOlder,
            savedHistory: history ? { ...get().savedHistory, [activeConversationId]: { cursor: history.cursor, hasOlder: history.hasOlder } } : get().savedHistory,
            identityChanges: history?.identityChanges.length ? history.identityChanges : get().identityChanges,
            loadingMessages: false,
            historyError: history?.unavailable ? i18n.t('chat.historyUnavailable', { count: history.unavailable }) : null,
            error: history?.unavailable ? i18n.t('chat.historyUnavailable', { count: history.unavailable }) : null,
          })
        } catch (error) {
          if (get().activeConversationId === activeConversationId) set({ messages: mergeById(cachedOlder, get().messages), loadingMessages: false, historyError: describe(error), error: describe(error) })
        }
      },

      async sendDraft(draft, requestedConversationId) {
        const conversationId = requestedConversationId ?? get().activeConversationId
        if (conversationId === null) {
          throw new Error('[state] no conversation is open')
        }
        assertActiveClientAccount(account.id)

        set({ sending: true, error: null })
        try {
          const record = await sendToOpenConversation(account, conversationId, draft, get())
          await saveMessage(record)
          set({
            messages: get().activeConversationId === conversationId
              ? mergeById([record], get().messages)
              : get().messages,
            sending: false,
            messagesVersion: get().messagesVersion + 1,
          })
        } catch (error) {
          set({ sending: false, error: describe(error) })
          throw error
        }
      },

      async sendText(plaintext, sendAt) {
        const { activeConversationId } = get()
        if (activeConversationId === null) {
          throw new Error('[state] no conversation is open')
        }
        assertActiveClientAccount(account.id)

        if (sendAt !== undefined && getActiveClientOrNull()?.isConnected !== true) {
          throw new Error(i18n.t('chat.scheduled.offline'))
        }

        // No socket to send over: the message is written locally and queued, so
        // what the reader typed is never lost to a tunnel. It gets both of its
        // identifiers now, and keeps them when it is finally sent — the queue is
        // keyed by the same ids the flusher will use.
        if (getActiveClientOrNull()?.isConnected !== true) {
          const messageId = uuidV7()
          const createdAt = nowSeconds()
          const placeholder = buildLocalMessageRecord(account, {
            conversationId: activeConversationId,
            messageId,
            envelopeId: uuidV7(),
            draft: { text: plaintext },
            createdAt,
            status: 'sending',
          })

          await enqueueWithPlaceholder(account.id, {
            id: placeholder.envelopeId,
            conversationId: activeConversationId,
            plaintext,
            createdAt,
            messageId,
          }, placeholder)
          set({
            messages: get().activeConversationId === activeConversationId
              ? mergeById([placeholder], get().messages)
              : get().messages,
            sending: false,
            messagesVersion: get().messagesVersion + 1,
          })
          if (getActiveClientOrNull()?.isConnected === true) {
            void get().actions.flushOutbox().catch((error: unknown) => {
              console.warn('[outbox] a newly queued message could not be flushed', error)
            })
          }
          return
        }

        set({ sending: true, error: null })
        try {
          const record = await sendToOpenConversation(
            account,
            activeConversationId,
            { text: plaintext },
            get(),
            sendAt === undefined ? {} : { sendAt },
          )
          if (sendAt !== undefined) {
            // The server keeps scheduled envelopes out of conversation history
            // until delivery, so retain the sender's encrypted-send result
            // locally with an explicit scheduled state for this device.
            const scheduled = { ...record, status: 'scheduled' as const, scheduledAt: sendAt }
            await saveMessage(scheduled)
            set({ sending: false, scheduledVersion: get().scheduledVersion + 1 })
            if (get().activeConversationId === activeConversationId) {
              set({ messages: mergeById([scheduled], get().messages), messagesVersion: get().messagesVersion + 1 })
            }
            return
          }
          await saveMessage(record)
          set({
            messages: get().activeConversationId === activeConversationId
              ? mergeById([record], get().messages)
              : get().messages,
            sending: false,
            messagesVersion: get().messagesVersion + 1,
          })
        } catch (error) {
          set({ sending: false, error: describe(error) })
          throw error
        }
      },

      /**
       * Sends whatever was written while the connection was down.
       *
       * Stops at the first failure rather than trying the rest: the failures here
       * are almost always "still not connected", and hammering a socket that is
       * not there would only bury the one useful error. Whatever is left stays
       * queued for the next attempt.
       */
      async flushOutbox() {
        assertActiveClientAccount(account.id)
        return runOutboxFlush(account.id, async () => {
          const queue = await listOutbox(account.id)
          if (queue.length === 0) {
            return
          }

          for (const item of queue) {
            try {
              const placeholder = await getMessage(account.id, item.id)
              const messageId = item.messageId ?? placeholder?.messageId ?? uuidV7()
              if (item.messageId === undefined) {
                await setOutboxMessageId(account.id, item.id, messageId)
              }
              const previousSend = await getMessageByMessageId(account.id, item.conversationId, messageId)
              if (
                previousSend !== null &&
                previousSend.envelopeId !== item.id &&
                (previousSend.status === 'sent' || previousSend.status === 'delivered' || previousSend.status === 'read')
              ) {
                await deleteMessage(account.id, item.id)
                await removeFromOutbox(account.id, item.id)
                if (get().activeConversationId === item.conversationId) {
                  set({ messages: mergeById(get().messages.filter((message) => message.envelopeId !== item.id), [previousSend]) })
                }
                continue
              }
              const record = await sendToOpenConversation(
                account,
                item.conversationId,
                { text: item.plaintext },
                get(),
                { createdAt: item.createdAt, messageId },
              )
              // The placeholder goes first: the real record has its own envelope
              // id, and both at once would be the message twice.
              await deleteMessage(account.id, item.id)
              await saveMessage(record)
              await removeFromOutbox(account.id, item.id)

              if (get().activeConversationId === item.conversationId) {
                set({
                  messages: mergeById(
                    get().messages.filter((message) => message.envelopeId !== item.id),
                    [record],
                  ),
                })
              }
            } catch (error) {
              console.warn('[outbox] a queued message could not be sent yet', error)
              break
            }
          }

          set({ messagesVersion: get().messagesVersion + 1 })
        })
      },

      async sendToSaved(plaintext) {
        assertActiveClientAccount(account.id)
        set({ sending: true, error: null })
        try {
          const result = await sendSavedMessage(account, { text: plaintext })
          set({
            messages:
              get().activeConversationId === result.conversationId
                ? mergeById([result.message], get().messages)
                : get().messages,
            sending: false,
            messagesVersion: get().messagesVersion + 1,
          })
        } catch (error) {
          set({ sending: false, error: describe(error) })
          throw error
        }
      },

      async sendVoice(blob, name) {
        assertActiveClientAccount(account.id)
        const { activeConversationId } = get()
        if (activeConversationId === null) {
          throw new Error('[state] no conversation is open')
        }

        // The placeholder id is what the row names and what the store answers
        // for, so the bubble can draw a file that is not on any server yet.
        const localId = `local:${uuidV7()}`
        const url = URL.createObjectURL(blob)
        const pending = usePendingVoiceStore.getState().add(localId, url, blob, name)

        const placeholder = buildLocalMessageRecord(account, {
          conversationId: activeConversationId,
          messageId: uuidV7(),
          envelopeId: uuidV7(),
          draft: { text: '', attachmentIds: [localId] },
          createdAt: nowSeconds(),
          status: 'sending',
        })
        await saveMessage(placeholder)
        set({
          messages: mergeById([placeholder], get().messages),
          messagesVersion: get().messagesVersion + 1,
        })

        try {
          const record = await deliverVoiceMessage(account, placeholder, localId, pending, get())
          set({
            messages: mergeById(
              get().messages.filter((message) => message.envelopeId !== placeholder.envelopeId),
              [record],
            ),
            messagesVersion: get().messagesVersion + 1,
          })

          usePendingVoiceStore.getState().remove(localId)
          URL.revokeObjectURL(url)
        } catch (error) {
          // The row stays, marked as failed. A recording that did not go out has
          // to be visible, or the reader cannot tell it from one that did.
          await markVoiceFailed(account.id, placeholder.envelopeId)
          set({
            messages: get().messages.map((message) =>
              message.envelopeId === placeholder.envelopeId ? { ...message, status: 'failed' } : message,
            ),
            messagesVersion: get().messagesVersion + 1,
          })
          usePendingVoiceStore.getState().fail(localId, describe(error))
          throw error
        }
      },

      async retryVoice(message) {
        if (
          message.accountId !== account.id ||
          message.senderAccountId !== account.id ||
          message.status !== 'failed' ||
          message.attachments.length !== 1
        ) {
          return
        }
        assertActiveClientAccount(account.id)
        const localId = message.attachments[0]
        if (localId === undefined || !localId.startsWith('local:')) {
          return
        }

        const stored = await getMessage(account.id, message.envelopeId)
        if (
          (stored !== null &&
            (stored.status !== 'failed' && stored.status !== 'sending')) ||
          (stored !== null &&
            (stored.conversationId !== message.conversationId ||
              stored.attachments.length !== 1 ||
              stored.attachments[0] !== localId))
        ) {
          return
        }

        // A failed send may already have removed the local row from IndexedDB.
        // The live message and its pending blob are enough for this session's
        // retry; if the row still exists, keep its stored metadata as authority.
        const placeholder = stored ?? message

        const pending = usePendingVoiceStore.getState().beginRetry(localId)
        if (pending === null) {
          return
        }

        try {
          await updateMessage(account.id, placeholder.envelopeId, { status: 'sending' })
          set({
            messages:
              get().activeConversationId === placeholder.conversationId
                ? get().messages.map((entry) =>
                    entry.envelopeId === placeholder.envelopeId ? { ...entry, status: 'sending' } : entry,
                  )
                : get().messages,
            messagesVersion: get().messagesVersion + 1,
          })

          const record = await deliverVoiceMessage(account, placeholder, localId, pending, get())
          set({
            messages:
              get().activeConversationId === placeholder.conversationId
                ? mergeById(get().messages.filter((entry) => entry.envelopeId !== placeholder.envelopeId), [record])
                : get().messages,
            messagesVersion: get().messagesVersion + 1,
          })
          usePendingVoiceStore.getState().remove(localId)
          URL.revokeObjectURL(pending.url)
        } catch (error) {
          await markVoiceFailed(account.id, placeholder.envelopeId)
          set({
            messages:
              get().activeConversationId === placeholder.conversationId
                ? get().messages.map((entry) =>
                    entry.envelopeId === placeholder.envelopeId ? { ...entry, status: 'failed' } : entry,
                  )
                : get().messages,
            messagesVersion: get().messagesVersion + 1,
          })
          usePendingVoiceStore.getState().fail(localId, describe(error))
          throw error
        }
      },

      async applyEnvelope(envelope) {
        await applyReceivedEnvelope(envelope, {
          account,
          isConversationOpen: (conversationId) => get().activeConversationId === conversationId,
          updateMessages: (update) => {
            set({ messages: update(get().messages) })
          },
          setIdentityChanges: (changes) => {
            set({ identityChanges: changes })
          },
          setError: (message) => {
            set({ error: message })
          },
          onMessageStored: () => {
            set({ messagesVersion: get().messagesVersion + 1 })
          },
          onCallSignal: async (envelope, payload) => {
            await handleCallSignal(account, envelope, payload)
          },
          ack: async (envelopeId) => {
            // Acknowledged only after the message is stored: a crash in between
            // costs a redelivery rather than a lost message.
            await requireActiveClient().ackEnvelopes([envelopeId])
          },
        })
      },

      async applyReceipt(envelopeIds, serverTimestamps) {
        // Only the envelopes this device uploaded are known here; the rest of a
        // batch belongs to devices it will never see. One of them is enough —
        // every envelope of one upload carries the same stamp.
        const stamped = new Map<string, number>()
        for (const [index, envelopeId] of envelopeIds.entries()) {
          const stamp = serverTimestamps[index]
          if (stamp !== undefined && stamp > 0) {
            stamped.set(envelopeId, stamp)
          }
        }

        const changed: Array<{ envelopeId: string; serverTimestamp: number }> = []
        for (const [envelopeId, serverTimestamp] of stamped) {
          if (await updateServerTimestamp(account.id, envelopeId, serverTimestamp)) {
            changed.push({ envelopeId, serverTimestamp })
          }
        }
        if (changed.length === 0) {
          return
        }

        const byEnvelope = new Map(changed.map((entry) => [entry.envelopeId, entry.serverTimestamp]))
        set({
          messages: get().messages.map((message) => {
            const serverTimestamp = byEnvelope.get(message.envelopeId)
            return serverTimestamp === undefined ? message : { ...message, serverTimestamp }
          }),
        })
      },

      async markRead(conversationId, at) {
        try {
          await markConversationRead(account.id, conversationId, at)
        } catch (error) {
          // Bookkeeping, and nothing the caller could do about it: a marker that
          // could not be saved costs a badge until the next write, and an
          // unhandled rejection would cost a console error nobody reads.
          console.warn('[state] the read marker could not be saved', error)
        }
        set({ messagesVersion: get().messagesVersion + 1 })
      },

      setPresence(event) {
        set({ presence: { ...get().presence, [event.accountId]: event } })
      },

      conversationUpdated(event) {
        set({
          conversationVersions: { ...get().conversationVersions,
            [event.conversationId]: (get().conversationVersions[event.conversationId] ?? 0) + 1 },
          conversations: get().conversations.map((conversation) => conversation.id === event.conversationId && event.title !== null
            ? { ...conversation, title: event.title } : conversation),
        })
      },

      setTyping(conversationId, accountId) {
        set({
          typing: withTyping(get().typing, conversationId, accountId, nowSeconds() + TYPING_TTL_SECONDS),
        })
      },

      setReadMarker(conversationId, accountId, lastReadAt) {
        const current = get().readMarkers[conversationId] ?? {}
        // Markers only ever move forward: a stale frame from a reconnect must not
        // un-read what a newer one already announced.
        if ((current[accountId] ?? 0) >= lastReadAt) {
          return
        }
        set({
          readMarkers: {
            ...get().readMarkers,
            [conversationId]: { ...current, [accountId]: lastReadAt },
          },
        })
      },

      applyReadMarkers(conversationId, markers) {
        const current = get().readMarkers[conversationId] ?? {}
        const merged = { ...current }
        for (const [accountId, lastReadAt] of Object.entries(markers)) {
          merged[accountId] = Math.max(merged[accountId] ?? 0, lastReadAt)
        }
        set({ readMarkers: { ...get().readMarkers, [conversationId]: merged } })
      },

      setBotThread(botId, messages) {
        const pending = get().botMessageMutations
        const incoming = messages.map((message) => applyBotMutation(message, pending[message.id]))
        const remaining = { ...pending }
        for (const message of messages) delete remaining[message.id]
        set({
          botThreads: { ...get().botThreads, [botId]: mergeBotMessages(get().botThreads[botId] ?? [], incoming) },
          botMessageMutations: remaining,
        })
      },

      appendBotMessage(botId, message) {
        const thread = get().botThreads[botId] ?? []
        // A message the socket announced can also be in the page that was just
        // fetched; the id is what keeps the thread from showing it twice.
        if (thread.some((entry) => entry.id === message.id)) {
          return
        }
        const pending = get().botMessageMutations[message.id]
        const remaining = { ...get().botMessageMutations }
        delete remaining[message.id]
        set({
          botThreads: {
            ...get().botThreads,
            [botId]: [...thread, applyBotMutation(message, pending)].sort((left, right) => left.createdAt - right.createdAt),
          },
          botMessageMutations: remaining,
        })
      },

      editBotMessage(messageId, text, replyMarkup, editedAt) {
        const currentMutation = get().botMessageMutations[messageId]
        if (currentMutation?.kind === 'delete' ||
          (currentMutation?.kind === 'edit' && currentMutation.editedAt >= editedAt)) return
        const mutation: BotMessageMutation = { kind: 'edit', text, replyMarkup, editedAt }
        const botThreads = { ...get().botThreads }
        for (const [botId, thread] of Object.entries(botThreads)) {
          const index = thread.findIndex((message) => message.id === messageId)
          if (index < 0) continue
          const next = [...thread]
          const current = next[index]
          if (current === undefined) continue
          next[index] = applyBotMutation(current, mutation)
          botThreads[botId] = next
        }
        set({ botThreads, botMessageMutations: { ...get().botMessageMutations, [messageId]: mutation } })
      },

      deleteBotMessage(messageId, deletedAt) {
        const currentMutation = get().botMessageMutations[messageId]
        if (currentMutation?.kind === 'delete' && currentMutation.deletedAt >= deletedAt) return
        const mutation: BotMessageMutation = { kind: 'delete', deletedAt }
        const botThreads = { ...get().botThreads }
        for (const [botId, thread] of Object.entries(botThreads)) {
          const index = thread.findIndex((message) => message.id === messageId)
          if (index < 0) continue
          const next = [...thread]
          const current = next[index]
          if (current === undefined) continue
          next[index] = applyBotMutation(current, mutation)
          botThreads[botId] = next
        }
        set({ botThreads, botMessageMutations: { ...get().botMessageMutations, [messageId]: mutation } })
      },

      async patchMessage(envelopeId, patch) {
        await updateMessage(account.id, envelopeId, patch)
        set({
          messages: get().messages.map((message) =>
            message.envelopeId === envelopeId ? { ...message, ...patch } : message,
          ),
          // An edit changes the text a chat row previews, so the list has to
          // re-read it just as it does for a new message.
          messagesVersion: get().messagesVersion + 1,
        })
      },

      async removeMessage(envelopeId) {
        await deleteMessage(account.id, envelopeId)
        set({
          messages: get().messages.filter((message) => message.envelopeId !== envelopeId),
          messagesVersion: get().messagesVersion + 1,
        })
      },

      dropConversationMessages(conversationId) {
        if (get().activeConversationId !== conversationId) {
          return
        }
        const fromSaved = isSaved(conversationId, get())
        set({ messages: [], messagesVersion: get().messagesVersion + 1, hasOlder: fromSaved, historyError: null,
          savedHistory: fromSaved ? { ...get().savedHistory, [conversationId]: { cursor: null, hasOlder: true } } : get().savedHistory })
      },

      async updateAccount(patch) {
        const next = { ...get().account, ...patch }
        await saveAccount(next)
        account = next
        set({ account: next })
        // The account is read with `getState()` rather than subscribed to, so
        // every screen that shows it — the sidebar, the chat list rows, the
        // profile — has to be told. The UI store owns that signal.
        useUiStore.getState().bumpAccountRevision()
      },

      refreshAccountContext(next) {
        if (next.id !== account.id) {
          throw new Error('[state] cannot change the account owned by a store')
        }
        account = next
        set({ account: next })
      },

      async acknowledgeIdentityChanges() {
        // Only the user can judge a changed identity key, so the journal is
        // cleared here and nowhere else.
        await clearIdentityChanges(account.id)
        set({ identityChanges: [] })
      },

      reset() {
        set({ ...initialState })
      },
    },
  }))
}

function applyBotMutation(message: BotMessage, mutation: BotMessageMutation | undefined): BotMessage {
  if (mutation === undefined) return message
  if (mutation.kind === 'delete') {
    return {
      ...message,
      isDeleted: true,
      deletedAt: Math.max(message.deletedAt ?? 0, mutation.deletedAt),
    }
  }
  if (message.isDeleted || (message.editedAt ?? 0) >= mutation.editedAt) return message
  return { ...message, text: mutation.text, replyMarkup: mutation.replyMarkup, editedAt: mutation.editedAt }
}

function isSaved(conversationId: string, state: AccountStore): boolean {
  return state.conversations.find((entry) => entry.id === conversationId)?.kind === 'saved'
}

/**
 * Sends a draft to whichever kind of conversation is open.
 *
 * The send helpers build the local row themselves, so the caller never
 * re-assembles one: the identifiers in it have to be the ones that actually went
 * out, and a second construction site is a second chance to get that wrong.
 */
async function sendToOpenConversation(
  account: Account,
  conversationId: string,
  draft: MessageDraft,
  state: AccountStore,
  options: SendOptions = {},
): Promise<MessageRecord> {
  const conversation = state.conversations.find((entry) => entry.id === conversationId)

  if (conversation?.kind === 'saved') {
    return (await sendSavedMessage(account, draft, conversationId, options)).message
  }

  if (conversation?.kind === 'group') {
    return (await sendGroupMessage(account, conversationId, draft, options)).message
  }

  if (conversation !== undefined && conversation.kind !== 'direct') {
    throw new Error(`[state] sending to a ${conversation.kind} is a server-side action, not an envelope`)
  }

  const peerAccountId = await resolveDirectPeer(account, conversationId)
  return (await sendDirectMessage(account, { conversationId, peerAccountId }, draft, options)).message
}

/** Uploads a voice note if needed, then sends a message that refers to it. */
async function deliverVoiceMessage(
  account: Account,
  placeholder: MessageRecord,
  localId: string,
  pending: Pick<PendingVoiceNote, 'blob' | 'name' | 'attachmentId'>,
  state: AccountStore,
): Promise<MessageRecord> {
  let attachmentId = pending.attachmentId
  if (attachmentId === null) {
    const uploaded = await uploadAll({
      account,
      conversationId: placeholder.conversationId,
      files: [{ blob: pending.blob, name: pending.name, compress: false }],
      caption: '',
      onProgress: (progress) => {
        usePendingVoiceStore.getState().setProgress(localId, progress.fraction)
      },
    })
    attachmentId = uploaded[0] ?? null
    if (attachmentId === null || uploaded.length !== 1) {
      throw new Error('[voice] the upload did not return exactly one attachment')
    }
    usePendingVoiceStore.getState().setAttachmentId(localId, attachmentId)
  } else {
    // The file is already on the server; this retry only needs to send the
    // message envelope that refers to it.
    usePendingVoiceStore.getState().setProgress(localId, 1)
  }

  // A failed voice note is kept only for this page session. Delete its local
  // placeholder before sending the message; if that send fails, the live row
  // remains retryable until the session ends, matching the chat's existing
  // cleanup behavior on the next visit.
  await deleteMessage(account.id, placeholder.envelopeId)
  const record = await sendToOpenConversation(
    account,
    placeholder.conversationId,
    { text: '', attachmentIds: [attachmentId] },
    state,
  )
  await saveMessage(record)
  return record
}

async function markVoiceFailed(accountId: string, envelopeId: string): Promise<void> {
  try {
    await updateMessage(accountId, envelopeId, { status: 'failed' })
  } catch (error) {
    // The live chat still marks the row failed and retains the retryable blob;
    // a local storage outage must not turn the original send error into a loss.
    console.warn('[voice] the failed state could not be saved locally', error)
  }
}

function describe(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}
