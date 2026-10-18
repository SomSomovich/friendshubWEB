import { useChannelPostsStore, channelFeedKey } from './channelPostsStore'
import { runReceiveWork } from '../crypto/receiveQueue'
import { sendHistory, clearHistoryTransfers } from '../crypto/historySync'
import { useHistorySyncStore } from './historySyncStore'
import type { StoreApi } from 'zustand/vanilla'
import { getConversationReads } from '../api/conversations'
import { listFolders, removeConversationFromFolder } from '../api/folders'
import { requiresLoginAfterFatal, reportSessionExpired } from '../auth/sessionExpiry'
import { ensurePrekeysUploaded } from '../crypto/account'
import { i18n } from '../i18n'
import { announceIncoming } from '../pwa/notify'
import { useToastStore, type ToastKind } from './toastStore'
import { getMessage } from '../storage/messages'
import { deleteConversationLocally } from '../storage/conversations'
import type { Account, Envelope } from '../types'
import type { WsClient } from '../ws/client'
import { ENVELOPE_TYPE_MESSAGE } from '../ws/envelopeTypes'
import { requireAccountStore } from './accountRegistry'
import type { AccountStore } from './accountStore'
import { refreshPins } from './pins'
import { triggerNudgeEffect } from '../utils/nudge'
import { forgetTemporaryRoomExpiry } from '../storage/temporaryRooms'
import { isMuteActive } from '../utils/time'

/**
 * Wires one WebSocket to one account's store.
 *
 * The connection layer knows nothing about accounts, and the store knows nothing
 * about sockets; this is the only place where the two meet. It exists because
 * nothing else can own it: the crypto state is per account, so envelopes must be
 * applied in the order they arrive, and a receipt only means something once the
 * store that holds the message has seen it.
 */

/**
 * How often a signed-in device re-checks that it can still be reached.
 *
 * The prekey pool is spent by other people's traffic, so it drains while nothing
 * on this device happens at all. Connecting is one moment to top it up — and the
 * only one, until this: a tab left open for days never reconnects, so it would
 * otherwise become silently unreachable exactly as a device that had just
 * signed in once used to.
 */
const PREKEY_RECHECK_MS = 15 * 60_000

export function attachClientToAccount(client: WsClient, account: Account): () => Promise<void> {
  const store = requireAccountStore(account.id)

  const replenishPrekeys = (): void => {
    void ensurePrekeysUploaded(account).catch((error: unknown) => {
      console.warn('[state] the prekey pool could not be topped up', error)
    })
  }
  const prekeyTimer = setInterval(replenishPrekeys, PREKEY_RECHECK_MS)

  // Decryption mutates the module's state, so envelopes are applied one at a
  // time. Firing them off concurrently would let two calls interleave inside the
  // WASM module, which has no lock of its own.
  let chain: Promise<void> = Promise.resolve()
  let disposed = false

  const detachDelivery = client.on('delivery', ({ envelopes }) => {
    if (disposed) return
    for (const envelope of envelopes) {
      chain = chain
        .then(async () => {
          if (disposed) return
          await runReceiveWork(account.id, () => store.getState().actions.applyEnvelope(envelope))
          requestConversationIfUnknown(store, account.id, envelope.conversationId)
          await announceMessage(store, account, envelope)
        })
        .catch((error: unknown) => {
          console.error('[state] an envelope could not be applied', error)
        })
    }
  })

  let exportChain: Promise<void> = Promise.resolve()
  const detachHistoryRequest = client.on('historyRequest', (request) => {
    if (disposed) return
    exportChain = exportChain.then(() => sendHistory(account, request, client, (work) => {
      if (disposed) return Promise.resolve()
      const next = chain.then(() => runReceiveWork(account.id, work))
      chain = next.catch(() => {})
      return next
    })).catch((cause: unknown) => {
      console.error('[history] export failed', cause)
      pushToast('error', cause instanceof Error ? cause.message : String(cause))
    })
  })
  const detachError = client.on('error', (error) => {
    if (error.message.includes('history_request:')) useHistorySyncStore.getState().fail(account.id, error.message)
    if (error.code === 'internal') pushInternalWsError(error.reference)
  })
  const detachReceipt = client.on('receipt', ({ envelopeIds, serverTimestamps }) => {
    void store
      .getState()
      .actions.applyReceipt(envelopeIds, serverTimestamps)
      .catch((error: unknown) => {
        console.error('[state] a receipt could not be applied', error)
      })
  })

  const detachPresence = client.on('presence', (event) => {
    store.getState().actions.setPresence(event)
  })

  const detachConversationUpdated = client.on('conversationUpdated', (event) => {
    store.getState().actions.conversationUpdated(event)
    void store.getState().actions.loadConversations()
  })
  const detachNudge = client.on('nudge', () => {
    triggerNudgeEffect()
  })
  const detachNudgeResult = client.on('nudgeResult', ({ delivered }) => {
    if (!delivered) {
      pushToast('info', i18n.t('chat.nudge.notDelivered'))
    }
  })
  const detachConversationExpired = client.on('conversationExpired', ({ conversationId }) => {
    void forgetTemporaryRoomExpiry(account.id, conversationId)
    void deleteConversationLocally(account.id, conversationId)
      .then(async () => {
        store.getState().actions.dropConversationMessages(conversationId)
        store.setState((state) => ({
          messagesVersion: state.messagesVersion + 1,
        }))
        await removeExpiredConversationFromFolders(account, conversationId)
        store.setState((state) => ({ foldersVersion: state.foldersVersion + 1 }))
        await store.getState().actions.loadConversations()
      })
      .catch((error: unknown) => {
        console.error('[state] an expired conversation could not be removed locally', error)
      })
  })
  const detachScheduledCreated = client.on('scheduledCreated', () => {
    store.setState((state) => ({ scheduledVersion: state.scheduledVersion + 1 }))
  })
  const detachScheduledCancelled = client.on('scheduledCancelled', ({ envelopeId }) => {
    const scheduled = store.getState().messages.find(
      (message) => message.envelopeId === envelopeId && message.status === 'scheduled',
    )
    if (scheduled !== undefined) {
      void store.getState().actions.removeMessage(envelopeId).catch((error: unknown) => {
        console.warn('[state] a cancelled scheduled message could not be removed', error)
      })
    }
    store.setState((state) => ({ scheduledVersion: state.scheduledVersion + 1 }))
  })
  const detachFoldersUpdated = client.on('foldersUpdated', ({ accountId }) => {
    if (accountId === account.id) {
      store.setState((state) => ({ foldersVersion: state.foldersVersion + 1 }))
    }
  })
  const detachTyping = client.on('typing', ({ conversationId, accountId }) => {
    store.getState().actions.setTyping(conversationId, accountId)
  })

  const detachReadReceipt = client.on('readReceipt', ({ conversationId, accountId, lastReadAt }) => {
    store.getState().actions.setReadMarker(conversationId, accountId, lastReadAt)
  })

  // A bot's reply is its own frame rather than an envelope, so it arrives here
  // rather than through the decryption path.
  const detachBotMessage = client.on('botMessage', (event) => {
    store.getState().actions.appendBotMessage(event.botId, {
      id: event.messageId,
      botId: event.botId,
      senderAccountId: account.id,
      direction: 'from_bot',
      text: event.text,
      replyToId: event.replyToMessageId,
      replyMarkup: event.replyMarkup,
      isDeleted: false,
      createdAt: event.createdAt,
    })
  })
  const detachBotMessageEdited = client.on('botMessageEdited', (event) => {
    store.getState().actions.editBotMessage(
      event.messageId,
      event.text,
      event.replyMarkup,
      event.editedAt,
    )
  })
  const detachBotMessageDeleted = client.on('botMessageDeleted', (event) => {
    store.getState().actions.deleteBotMessage(event.messageId, event.deletedAt)
  })

  const detachChannelPost = client.on('channelPost', (event) => {
    const cache = useChannelPostsStore.getState()
    const previous = cache.feeds[channelFeedKey(account.id, event.channelId)]?.find((post) => post.id === event.postId)
    cache.merge(account.id, event.channelId, [{
      id: event.postId, channelId: event.channelId, authorType: event.authorType === 'bot' ? 'bot' : 'account',
      authorId: event.authorId, text: event.text, attachmentIds: event.attachmentIds,
      replyToPostId: event.replyToPostId, createdAt: event.createdAt,
      forwardFrom: previous?.forwardFrom ?? null, editedAt: previous?.editedAt ?? null,
      pinnedAt: previous?.pinnedAt ?? null, discussionCommentCount: previous?.discussionCommentCount ?? 0,
    }])
    store.setState((state) => ({ messagesVersion: state.messagesVersion + 1 }))
    requestConversationIfUnknown(store, account.id, event.channelId)
  })

  const detachFatal = client.on('fatal', ({ code }) => {
    if (requiresLoginAfterFatal(code)) {
      void reportSessionExpired(account)
    }
  })

  /**
   * Whether this socket has ever completed a handshake.
   *
   * The distinction is what makes the two notices honest: a first connection
   * that never came up is already reported by the offline banner, and calling it
   * "restored" afterwards would be a lie about a connection that never existed.
   */
  let hasConnected = false
  const detachDisconnected = client.on('disconnected', ({ final }) => {
    // A deliberate close is a sign-out or an account switch, not a failure.
    if (final) {
      return
    }
    pushToast('error', i18n.t('app.connectionLost'))
  })

  // A connection is the moment the queue from the last disconnection can go out,
  // and one of the two moments a conversation's pins can have changed without
  // this device noticing. The other is opening the conversation.
  const detachConnected = client.on('connected', () => {
    useChannelPostsStore.getState().invalidate(account.id)
    if (hasConnected) {
      pushToast('success', i18n.t('app.connectionRestored'))
    }
    hasConnected = true

    // Being connected is the moment to make sure other people can still reach
    // *this* device. The one-time prekey pool is what they draw on to open a
    // session, it is consumed by their traffic rather than by anything this
    // client does, and until this ran it was only ever refilled by signing in —
    // so a device that stayed signed in drained to nothing and everybody
    // writing to it was told it had no prekeys left.
    replenishPrekeys()

    void store
      .getState()
      .actions.flushOutbox()
      .catch((error: unknown) => {
        console.error('[state] the outbox could not be flushed', error)
      })

    const open = store.getState().activeConversationId
    if (open !== null) {
      void refreshPins(account, open).catch((error: unknown) => {
        console.warn('[state] the pins could not be refreshed', error)
      })
      // Read markers too: while this device was away somebody may have read the
      // whole conversation, and the ticks would stay grey until it is reopened.
      void getConversationReads(account, open)
        .then((reads) => {
          store.getState().actions.applyReadMarkers(
            open,
            Object.fromEntries(reads.map((entry) => [entry.accountId, entry.lastReadAt])),
          )
        })
        .catch((error: unknown) => {
          console.warn('[state] the read markers could not be refreshed', error)
        })
    }
  })

  let detachPromise: Promise<void> | null = null
  return () => {
    if (detachPromise !== null) return detachPromise
    disposed = true
    clearInterval(prekeyTimer)
    detachDelivery()
    detachHistoryRequest()
    detachError()
    clearHistoryTransfers(account.id)
    detachReceipt()
    detachPresence()
    detachTyping()
    detachConversationUpdated()
    detachNudge()
    detachNudgeResult()
    detachConversationExpired()
    detachScheduledCreated()
    detachScheduledCancelled()
    detachFoldersUpdated()
    detachReadReceipt()
    detachBotMessage()
    detachBotMessageEdited()
    detachBotMessageDeleted()
    detachChannelPost()
    detachConnected()
    detachDisconnected()
    detachFatal()
    detachPromise = Promise.allSettled([chain, exportChain]).then(() => {})
    return detachPromise
  }
}

/** Keeps the server-backed folder list in sync with a room deleted by expiry. */
async function removeExpiredConversationFromFolders(
  account: Account,
  conversationId: string,
): Promise<void> {
  try {
    const folders = await listFolders(account)
    const containing = folders.filter((folder) => folder.conversationIds.includes(conversationId))
    const results = await Promise.allSettled(
      containing.map((folder) => removeConversationFromFolder(account, folder.id, conversationId)),
    )
    if (results.some((result) => result.status === 'rejected')) {
      console.warn('[state] an expired conversation could not be removed from every folder')
    }
  } catch (error) {
    // Expiry has already removed the room locally. The folder list remains
    // server-backed and will be read again when the chat list is opened.
    console.warn('[state] expired conversation folders could not be refreshed', error)
  }
}

/** A toast raised from the socket layer; see `src/state/toastStore.ts`. */
function pushToast(kind: ToastKind, message: string): void {
  useToastStore.getState().push({ kind, message })
}

/** Never show server internals for dispatch failures; keep the reference handy for support. */
function pushInternalWsError(reference: string | null): void {
  const cleanReference = reference?.trim() || null
  const message = cleanReference === null
    ? i18n.t('errors.wsInternal')
    : `${i18n.t('errors.wsInternal')} ${i18n.t('errors.supportReference', { reference: cleanReference })}`

  useToastStore.getState().push({
    kind: 'error',
    message,
    timeoutMs: 20_000,
    ...(cleanReference === null ? {} : {
      actionLabel: i18n.t('errors.copyReference'),
      onAction: () => {
        const clipboard = navigator.clipboard
        if (clipboard === undefined) {
          pushToast('error', i18n.t('common.copyFailed'))
          return
        }
        void clipboard.writeText(cleanReference)
          .then(() => pushToast('success', i18n.t('common.copied')))
          .catch((error: unknown) => {
            console.error('[ws] the support reference could not be copied', error)
            pushToast('error', i18n.t('common.copyFailed'))
          })
      },
    }),
  })
}

/**
 * Announces a message from somebody else that is not already on screen.
 *
 * Skipped for the open conversation: the reader is looking at it, and a system
 * banner for a message already visible is noise. Sync copies are skipped too —
 * they are this account's own messages coming back from another device.
 */
async function announceMessage(
  store: StoreApi<AccountStore>,
  account: Account,
  envelope: Envelope,
): Promise<void> {
  if (
    envelope.envelopeType !== ENVELOPE_TYPE_MESSAGE ||
    envelope.senderAccountId === account.id ||
    envelope.conversationId === null ||
    (store.getState().activeConversationId === envelope.conversationId &&
      document.visibilityState === 'visible')
  ) {
    return
  }

  const conversation = store
    .getState()
    .conversations.find((entry) => entry.id === envelope.conversationId)
  if (conversation === undefined) {
    return
  }
  if (conversation.archivedAt !== null) {
    return
  }

  // Read back from storage rather than from the open window: the window holds
  // one conversation, and the whole point here is the ones that are not open.
  const message = await getMessage(account.id, envelope.envelopeId)

  await announceIncoming({
    accountId: account.id,
    conversationId: conversation.id,
    title: conversation.title ?? account.username,
    body: message?.plaintext ?? '',
    muted: isMuteActive(conversation.mutedUntil),
  })
}

/**
 * Conversations already asked for during this connection.
 *
 * A message from somebody the account has never talked to arrives before its
 * conversation does — the server sends the envelope, not the list. One extra
 * sync per unknown conversation is enough; a per-connection memo keeps a burst
 * of ten messages from becoming ten requests.
 */
const requested = new Set<string>()

function requestConversationIfUnknown(
  store: StoreApi<AccountStore>,
  accountId: string,
  conversationId: string | null,
): void {
  if (conversationId === null) {
    return
  }
  if (store.getState().conversations.some((entry) => entry.id === conversationId)) {
    return
  }

  const key = `${accountId}:${conversationId}`
  if (requested.has(key)) {
    return
  }
  requested.add(key)

  void store
    .getState()
    .actions.loadConversations()
    .catch((error: unknown) => {
      console.warn('[state] could not refresh the conversation list', error)
    })
}
