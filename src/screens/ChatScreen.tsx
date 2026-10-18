import { lazy, Suspense } from 'react'
import { PanelSkeleton } from '../components/settings/PanelSkeleton'
import { PanelError } from '../components/settings/PanelError'
import {
  CalendarClock,
  Clock3,
  Eraser,
  Hand,
  MessageSquare,
  Phone,
  ShieldAlert,
  Trash2,
  UserRoundMinus,
  UserRoundPlus,
  Video,
  VolumeX,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useStore } from 'zustand'
import { addContact, removeContact } from '../api/contacts'
import { resolveAvatarUrl } from '../api/avatars'
import { muteConversation, unmuteConversation } from '../api/conversations'
import { ApiError } from '../api/errors'
import { pinMessage as pinOnServer, unpinMessage as unpinOnServer } from '../api/pins'
import { startCall } from '../calls/manager'
import { listScheduled } from '../api/scheduled'
import { preparePending, releasePending, type PendingAttachment } from '../attachments/prepare'
import { AttachmentComposer } from '../components/chat/AttachmentComposer'
import { AttachmentViewer } from '../components/chat/AttachmentViewer'
import { ChatHeader } from '../components/chat/ChatHeader'
import { ChatSearchOverlay } from '../components/chat/ChatSearchOverlay'
import { MessageComposer, type EditingState } from '../components/chat/MessageComposer'
import { ScheduledMessagesDialog } from '../components/chat/ScheduledMessagesDialog'
import { MessageList, type MessageListHandle } from '../components/chat/MessageList'
import { CreatePollDialog } from '../components/chat/CreatePollDialog'
import { PollCard } from '../components/chat/PollCard'
import { PinnedBanner } from '../components/chat/PinnedBanner'
import { buildMessageMenuItems, buildReactionOptions } from '../components/chat/messageMenu'
import { presenceText } from '../components/chat/presenceText'
import { MuteDialog, type MuteChoice } from '../components/layout/MuteDialog'
import { ConversationProfileModal } from '../components/profile/ConversationProfileModal'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { ContextMenu } from '../components/ui/ContextMenu'
import type { DropdownItem } from '../components/ui/DropdownMenu'
import { EmptyState } from '../components/ui/EmptyState'
import { Modal } from '../components/ui/Modal'
import { Button } from '../components/ui/Button'
import { useActiveAccount } from '../hooks/useActiveAccount'
import { useChatSearch } from '../hooks/useChatSearch'
import { useConversation, type ConversationView } from '../hooks/useConversation'
import { useConversationDetails } from '../hooks/useConversationDetails'
import { useConversationMembers } from '../hooks/useConversationMembers'
import { useConversationPolls } from '../hooks/useConversationPolls'
import { usePeerInfo } from '../hooks/usePeerInfo'
import { usePins } from '../hooks/usePins'
import { useReadReceipts } from '../hooks/useReadReceipts'
import { useSenderNames } from '../hooks/useSenderNames'
import { useToast } from '../hooks/useToast'
import { describeCause } from '../utils/errors'
import { ROUTES, conversationSettingsPath } from '../router/paths'
import { requireAccountStore } from '../state/accountRegistry'
import { applyDelete, applyEdit, applyReaction } from '../state/messageMutations'
import { refreshPins } from '../state/pins'
import { usePendingVoiceStore } from '../state/pendingVoiceStore'
import { clearConversationHistory, deleteConversationLocally } from '../storage/conversations'
import { getPinScopes, pinMessage, pinMessageLocally, unpinMessage, unpinMessageLocally } from '../storage/pinned'
import { getTemporaryRoomExpiry } from '../storage/temporaryRooms'
import type { MessageRecord } from '../storage/db'
import {
  hideConversation,
  setHistoryCursor,
} from '../storage/read_state'
import { getActiveClientOrNull } from '../ws/activeClient'
import { useUiStore } from '../state/uiStore'
import type { AttachmentMime } from '../attachments/mime'
import { uploadAll, type UploadProgress } from '../attachments/send'
import { isMuteActive, nowSeconds } from '../utils/time'
import { readWatermark } from '../utils/readReceipts'
import { activeTypers } from '../utils/typing'
import type { Account } from '../types'

/**
 * The open conversation.
 *
 * Split in two so the route's parameters can be validated before any of the
 * screen's hooks run — a chat id that is not a chat, or no signed-in account,
 * must not leave a half-mounted transcript behind.
 */
const ChannelScreen = lazy(() => import('./ChannelScreen').then((module) => ({ default: module.ChannelScreen })))

export function ChatScreen() {
  const { id } = useParams<{ id: string }>()
  const account = useActiveAccount()

  if (id === undefined) {
    return <Navigate to={ROUTES.app} replace />
  }
  if (account === null) {
    return null
  }
  // Keyed by conversation so every piece of per-chat state — the draft, the open
  // menus, the search — starts fresh instead of leaking between chats.
  return <ConversationEntry key={`${account.id}:${id}`} account={account} conversationId={id} />
}

function ConversationEntry({ account, conversationId }: { account: Account; conversationId: string }) {
  const view = useConversation(account, conversationId)
  if (view.loading) return <PanelSkeleton />
  if (view.conversation?.kind === 'channel') return <Suspense fallback={<PanelSkeleton />}><ChannelScreen account={account} conversation={view.conversation} /></Suspense>
  if (view.conversation?.kind === 'group') return <GroupMembershipGate account={account} conversationId={conversationId} conversationView={view} />
  return <ChatView account={account} conversationId={conversationId} conversationView={view} />
}

function GroupMembershipGate({ account, conversationId, conversationView }: { account: Account; conversationId: string; conversationView: ConversationView }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const store = requireAccountStore(account.id)
  const detail = useConversationDetails(account, conversationId, 'group')
  const detailNotFound = detail.notFound
  const reloadDetail = detail.reload
  const [revoked, setRevoked] = useState(false)

  useEffect(() => {
    if (detailNotFound) void store.getState().actions.loadConversations()
  }, [detailNotFound, store])

  useEffect(() => {
    const refresh = () => reloadDetail()
    window.addEventListener('focus', refresh)
    return () => window.removeEventListener('focus', refresh)
  }, [reloadDetail])

  const leaveUnavailable = () => {
    setRevoked(true)
    void store.getState().actions.loadConversations()
  }

  if (revoked || detailNotFound) {
    return <div className="flex min-h-0 flex-1 flex-col bg-bg">
      <EmptyState icon={ShieldAlert} title={t('conversation.privateUnavailable')}
        action={<Button variant="secondary" onClick={() => { void navigate(ROUTES.app, { replace: true }) }}>{t('chat.back')}</Button>} />
    </div>
  }
  if (detail.data === null) {
    return <div className="flex min-h-0 flex-1 flex-col bg-bg p-4">
      {detail.error === null ? <PanelSkeleton /> : <PanelError message={detail.error} onRetry={reloadDetail} />}
    </div>
  }

  // The group detail is the current membership check and identity source. A
  // saved IndexedDB title or avatar never makes it past this gate.
  const freshConversation = {
    ...conversationView.conversation!,
    title: detail.data.title,
    avatarUrl: detail.data.avatarUrl ?? null,
  }
  const freshView: ConversationView = {
    ...conversationView,
    conversation: freshConversation,
    avatarUrl: detail.data.avatarUrl === undefined ? null : resolveAvatarUrl(detail.data.avatarUrl),
  }
  return <ChatView account={account} conversationId={conversationId} conversationView={freshView}
    onAccessRevoked={leaveUnavailable} onAvatarNotFound={leaveUnavailable} />
}

/**
 * Group size past which typing is not reported.
 *
 * The server stops fanning it out beyond its own threshold (`TYPING_MAX_GROUP_MEMBERS`),
 * and sending into that would spend a rate limit shared with the whole
 * conversation on frames nobody receives. Thirty is the figure the protocol
 * documents as typical, and erring low costs only a missing indicator.
 */
const TYPING_MAX_GROUP_MEMBERS = 30
/** Shared so an absent conversation does not allocate a new object per render. */
const EMPTY_MARKERS: Record<string, number> = {}
/** How often this device may report typing, per conversation (API_FRONTEND.txt §27). */
const TYPING_THROTTLE_MS = 3_000

function ChatView({ account, conversationId, conversationView, onAccessRevoked, onAvatarNotFound }: {
  account: Account
  conversationId: string
  conversationView: ConversationView
  onAccessRevoked?: () => void
  onAvatarNotFound?: () => void
}) {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const toast = useToast()
  const openProfile = useUiStore((state) => state.openProfile)
  const store = requireAccountStore(account.id)

  const { conversation, peerAccountId, contactName, avatarUrl, loading: loadingConversation } = conversationView
  const isGroup = conversation?.kind === 'group'
  const peer = usePeerInfo(account, peerAccountId)
  const groupMembers = useConversationMembers(account, conversationId, conversation?.kind === 'group' ? 'group' : null)
  const pins = usePins(account, conversationId)

  const messages = useStore(store, (state) => state.messages)
  const polls = useConversationPolls(account, conversationId, isGroup, messages)
  const typing = useStore(store, (state) => state.typing)
  const readMarkers = useStore(store, (state) => state.readMarkers[conversationId] ?? EMPTY_MARKERS)
  const loadingMessages = useStore(store, (state) => state.loadingMessages)
  const historyError = useStore(store, (state) => state.historyError)
  const hasOlder = useStore(store, (state) => state.hasOlder)
  const scheduledVersion = useStore(store, (state) => state.scheduledVersion)

  useEffect(() => {
    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | null = null

    const reconcile = async (): Promise<void> => {
      const scheduled = store.getState().messages.filter(
        (message) => message.status === 'scheduled' && message.scheduledAt !== undefined,
      )
      const nowMs = Date.now()
      const due = scheduled.filter((message) => message.scheduledAt! * 1000 <= nowMs)
      if (due.length > 0) {
        try {
          const active = new Set((await listScheduled(account)).map((item) => item.envelopeId))
          if (cancelled) return
          await Promise.all(due.filter((message) => !active.has(message.envelopeId)).map((message) =>
            store.getState().actions.patchMessage(message.envelopeId, { status: 'unconfirmed' }).catch((error: unknown) => {
              console.warn('[chat] a completed scheduled message could not be updated', error)
            }),
          ))
        } catch (error) {
          console.warn('[chat] scheduled messages could not be reconciled', error)
        }
      }
      if (cancelled) return
      const remaining = store.getState().messages.filter(
        (message) => message.status === 'scheduled' && message.scheduledAt !== undefined,
      )
      if (remaining.length === 0) return
      const nextAt = Math.min(...remaining.map((message) => message.scheduledAt! * 1000))
      const delay = nextAt <= Date.now() ? 30_000 : Math.min(nextAt - Date.now(), 2_147_483_647)
      timer = setTimeout(() => { void reconcile() }, delay)
    }

    void reconcile()
    return () => {
      cancelled = true
      if (timer !== null) clearTimeout(timer)
    }
  }, [account, messages, store])

  const listRef = useRef<MessageListHandle>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [highlight, setHighlight] = useState<{ id: string; token: number } | null>(null)
  const [menu, setMenu] = useState<{ message: MessageRecord; x: number; y: number } | null>(null)
  const [editing, setEditing] = useState<EditingState | null>(null)
  const [pendingDelete, setPendingDelete] = useState<MessageRecord | null>(null)
  const [pendingUnpin, setPendingUnpin] = useState<MessageRecord | null>(null)
  const [pinTarget, setPinTarget] = useState<{
    message: MessageRecord
    local: boolean
    global: boolean
  } | null>(null)
  const [confirming, setConfirming] = useState<'clear' | 'delete' | null>(null)
  const [muteOpen, setMuteOpen] = useState(false)
  const [scheduledOpen, setScheduledOpen] = useState(false)
  const [pollComposerOpen, setPollComposerOpen] = useState(false)
  const [temporaryRoomExpiry, setTemporaryRoomExpiry] = useState<{
    accountId: string
    conversationId: string
    expiresAt: number | null
  } | null>(null)
  const [nudgeCooldownUntil, setNudgeCooldownUntil] = useState(0)
  const [nudgeClock, setNudgeClock] = useState(() => nowSeconds())
  const [expiryClock, setExpiryClock] = useState(() => nowSeconds())
  const [attachments, setAttachments] = useState<PendingAttachment[]>([])
  const attachmentsRef = useRef(attachments)
  const attachmentViewActive = useRef(true)
  const [caption, setCaption] = useState('')
  const [uploadProgress, setUploadProgress] = useState<UploadProgress | null>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const sendingAttachmentsRef = useRef(false)
  const [viewer, setViewer] = useState<{ url: string; mime: AttachmentMime } | null>(null)
  /** The group's or channel's profile; see `openIdentity` below. */
  const [profileOpen, setProfileOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [focusToken, setFocusToken] = useState(0)
  /** When typing was last reported here, for the throttle below. */
  const lastTypingSentRef = useRef(0)
  // Ticks so the "typing" line disappears on its own five seconds after the last
  // frame; nothing arrives to say it stopped.
  const [typingClock, setTypingClock] = useState(() => nowSeconds())
  const legacyRoomExpiresAt =
    temporaryRoomExpiry?.accountId === account.id &&
    temporaryRoomExpiry.conversationId === conversationId
      ? temporaryRoomExpiry.expiresAt
      : null
  const temporaryRoomExpiresAt = conversation?.expiresAt === undefined
    ? legacyRoomExpiresAt
    : conversation.expiresAt
  const roomClosing = isGroup && (
    conversation?.closedAt != null ||
    (temporaryRoomExpiresAt !== null && expiryClock >= temporaryRoomExpiresAt)
  )

  useEffect(() => {
    attachmentViewActive.current = true
    return () => {
      attachmentViewActive.current = false
      attachmentsRef.current.forEach(releasePending)
      attachmentsRef.current = []
    }
  }, [])

  const search = useChatSearch(account, conversationId, searchOpen)

  // The newest message somebody else wrote: what the read marker is armed by.
  const newestIncomingAt =
    messages.find((message) => message.senderAccountId !== account.id)?.clientTimestamp ?? null
  useReadReceipts(account, conversationId, newestIncomingAt)

  /**
   * The point everybody else has read up to.
   *
   * `memberCount - 1` others: a direct chat has one, and a group needs all of
   * them. A saved conversation has none, so nothing is ever shown as read.
   */
  const readUpTo = readWatermark(
    readMarkers,
    account.id,
    conversation === null ? 1 : Math.max(1, conversation.memberCount - 1),
  )

  useEffect(() => {
    void store.getState().actions.openConversation(conversationId)
    // Opening a conversation is what marks it read, including through a link.
    // Through the store, not the storage layer directly: the list is still
    // showing this conversation's row, and it has to be told the badge it drew
    // from the old marker is no longer true.
    void store.getState().actions.markRead(conversationId)
    return () => {
      store.getState().actions.closeConversation(conversationId)
    }
  }, [store, account.id, conversationId])

  useEffect(() => {
    const client = getActiveClientOrNull()
    if (client === null) return
    return client.on('conversationExpired', ({ conversationId: expiredId }) => {
      if (expiredId === conversationId) void navigate(ROUTES.app, { replace: true })
    })
  }, [conversationId, navigate])

  useEffect(() => {
    let cancelled = false
    if (conversation?.kind === 'group' && conversation.expiresAt === undefined) {
      void getTemporaryRoomExpiry(account.id, conversationId).then((expiresAt) => {
        if (!cancelled) setTemporaryRoomExpiry({ accountId: account.id, conversationId, expiresAt })
      })
    }
    return () => { cancelled = true }
  }, [account.id, conversation?.kind, conversation?.expiresAt, conversationId])

  useEffect(() => {
    if (temporaryRoomExpiresAt === null) return
    const update = (): void => setExpiryClock(nowSeconds())
    update()
    const interval = setInterval(update, 60_000)
    const untilExpiry = Math.max(0, temporaryRoomExpiresAt - nowSeconds()) * 1000
    const expiryTimer = setTimeout(update, untilExpiry)
    window.addEventListener('focus', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(interval)
      clearTimeout(expiryTimer)
      window.removeEventListener('focus', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [temporaryRoomExpiresAt])

  useEffect(() => {
    const mutedUntil = conversation?.mutedUntil ?? null
    if (mutedUntil === null || !isMuteActive(mutedUntil)) return
    const delay = Math.min(2_147_000_000, Math.max(0, mutedUntil - nowSeconds()) * 1000 + 20)
    const update = (): void => setExpiryClock(nowSeconds())
    const timer = setTimeout(update, delay)
    window.addEventListener('focus', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('focus', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [conversation?.mutedUntil])

  useEffect(() => {
    if (nudgeCooldownUntil <= nowSeconds()) return
    const timer = setInterval(() => {
      const now = nowSeconds()
      setNudgeClock(now)
      if (now >= nudgeCooldownUntil) clearInterval(timer)
    }, 1000)
    return () => clearInterval(timer)
  }, [nudgeCooldownUntil])

  useEffect(() => {
    const timer = setInterval(() => {
      setTypingClock(nowSeconds())
    }, 2_000)
    return () => {
      clearInterval(timer)
    }
  }, [])

  useEffect(() => {
    if (highlight === null) {
      return
    }
    const timer = setTimeout(() => {
      setHighlight(null)
    }, 2000)
    return () => {
      clearTimeout(timer)
    }
  }, [highlight])

  /**
   * Whether typing is worth reporting here at all.
   *
   * The server does not fan it out for a channel, a saved conversation or a
   * large group, and the rate limit is per (account, conversation) — sending
   * into that would spend the budget on frames nobody receives.
   */
  const typingAllowed =
    conversation !== null &&
    (conversation.kind === 'direct' ||
      (conversation.kind === 'group' && conversation.memberCount <= TYPING_MAX_GROUP_MEMBERS))

  const typers = activeTypers(typing, conversationId, typingClock).filter(
    (id) => id !== account.id,
  )

  const senderIds = useMemo(
    () =>
      isGroup
        ? [...new Set(messages.filter((m) => m.senderAccountId !== account.id).map((m) => m.senderAccountId))]
        : [],
    [isGroup, messages, account.id],
  )
  const senderNames = useSenderNames(account, senderIds)
  const transcriptSenderNames = useMemo(() => {
    if (!isGroup) return senderNames
    const names = new Map(senderNames)
    names.set(account.id, account.username)
    return names
  }, [account.id, account.username, isGroup, senderNames])
  const senderTags = useMemo(() => {
    if (!isGroup) return new Map<string, string>()
    return new Map(
      groupMembers.members
        .filter((member) => member.actorType === 'account' && typeof member.groupTag === 'string' && member.groupTag.length > 0)
        .map((member) => [member.id, member.groupTag as string]),
    )
  }, [groupMembers.members, isGroup])

  const title = useMemo(() => {
    if (conversation === null) {
      return loadingConversation ? '' : t('chat.notFound')
    }
    if (conversation.kind === 'saved') {
      return t('chatList.saved')
    }
    if (conversation.kind === 'direct') {
      return contactName ?? peer.profile?.username ?? t('chatList.unknownPeer')
    }
    return conversation.title ?? t('chatList.unknownPeer')
  }, [conversation, contactName, peer.profile, loadingConversation, t])

  /**
   * What to say about somebody typing, or `null`.
   *
   * Computed rather than memoised: `activeTypers` returns a fresh list on every
   * render, so a memo here would never hit — and the value that feeds the
   * subtitle below is this string, which compares by value.
   */
  const typingLine =
    conversation === null || typers.length === 0
      ? null
      : typers.length === 1
        ? t('chat.typing.one', {
            // A one-to-one conversation has exactly one possible typer, and
            // their name is already the title; a group needs a lookup.
            name:
              conversation.kind === 'direct'
                ? title
                : (senderNames.get(typers[0] ?? '') ?? t('chatList.unknownPeer')),
          })
        : t('chat.typing.many')

  const subtitle = useMemo(() => {
    if (conversation === null) {
      return null
    }
    if (conversation.kind === 'saved') {
      return account.fhNumber
    }
    // Somebody typing displaces the usual subtitle: it is the more interesting
    // fact, and it is what the reader is waiting on.
    if (typingLine !== null) {
      return typingLine
    }
    if (conversation.kind === 'direct') {
      return presenceText(peer.presence, i18n.language, t)
    }
    return t('chat.memberCount', { count: conversation.memberCount })
  }, [conversation, peer.presence, i18n.language, t, account.fhNumber, typingLine])

  const senderNameFor = (message: MessageRecord): string => {
    if (message.senderAccountId === account.id) {
      return t('chat.you')
    }
    // In a one-to-one conversation "somebody else" can only be the peer, and the
    // names are only looked up for groups — where the sender is genuinely unknown.
    if (conversation?.kind === 'direct') {
      return title
    }
    return senderNames.get(message.senderAccountId) ?? t('chatList.unknownPeer')
  }

  /**
   * Tells the conversation that somebody is typing.
   *
   * Throttled to one frame per three seconds, which is the server's own rule.
   * Sent as a keystroke happens rather than on a timer: there is no "stopped"
   * frame, so a stream of them is what keeps the indicator alive, and it expires
   * on its own five seconds after the last.
   */
  function reportTyping(): void {
    if (!typingAllowed) {
      return
    }
    const now = Date.now()
    if (now - lastTypingSentRef.current < TYPING_THROTTLE_MS) {
      return
    }

    const client = getActiveClientOrNull()
    if (client?.isConnected !== true) {
      return
    }
    try {
      client.sendTyping(conversationId)
      lastTypingSentRef.current = now
    } catch (error) {
      // A frame that could not go out is not worth interrupting the typing it
      // was reporting.
      console.warn('[chat] the typing frame was not sent', error)
    }
  }

  function report(cause: unknown, fallbackKey: 'chat.actionFailed'): void {
    const message = describeCause(cause)
    console.error('[chat] an action failed', cause)
    toast.notify({ kind: 'error', message: message.length > 0 ? message : t(fallbackKey) })
  }

  /**
   * Starts a call to the other member of this conversation.
   *
   * The call manager reports its own failures on the call screen, so nothing is
   * caught here — the only thing this has to decide is whether there is a peer
   * to call at all, which for a direct chat is a question the conversation
   * lookup has already answered.
   */
  function beginCall(withVideo: boolean): void {
    if (peerAccountId === null) {
      toast.notify({ kind: 'error', message: t('call.startFailed') })
      return
    }
    void startCall(account, {
      peerAccountId,
      // The header's title, which is already the contact name or the profile
      // name: the callee is told who is calling by the profile read instead.
      peerName: title,
      conversationId,
      withVideo,
    })
  }

  /**
   * What tapping the identity block in the header does.
   *
   * A direct chat has a person at the other end, so it opens that person's
   * profile; a group or a channel has a subject of its own, so it opens the
   * conversation's — which is where the settings pencil lives. Saved Messages
   * has neither, and its header leads nowhere.
   */
  function openIdentity(): void {
    if (conversation === null) {
      return
    }
    if (conversation.kind === 'direct') {
      if (peerAccountId !== null) {
        openProfile(peerAccountId)
      }
      return
    }
    if (conversation.kind === 'group' || conversation.kind === 'channel') {
      setProfileOpen(true)
    }
  }

  /** Scrolls to a message and outlines it briefly. */
  function jumpTo(envelopeId: string): void {
    const found = listRef.current?.scrollToMessage(envelopeId) ?? false
    if (!found) {
      toast.notify({ kind: 'info', message: t('chat.messageNotLoaded') })
      return
    }
    setHighlight({ id: envelopeId, token: Date.now() })
  }

  /** Adds a picked file to the overlay, measuring it once for the size hint. */
  async function addAttachment(file: File): Promise<void> {
    try {
      // Compressed by default: it is what most pictures want, and the checkbox
      // is right there for the ones that do not.
      const pending = await preparePending(file, true)
      if (!attachmentViewActive.current) {
        releasePending(pending)
        return
      }
      updateAttachments((current) => [...current, pending])
    } catch (error) {
      report(error, 'chat.actionFailed')
    }
  }

  function updateAttachments(update: (current: PendingAttachment[]) => PendingAttachment[]): void {
    const next = update(attachmentsRef.current)
    attachmentsRef.current = next
    setAttachments(next)
  }

  /**
   * Sends a finished recording, without asking again.
   *
   * The upload belongs to the store: the note appears in the chat before it has
   * left the device, and the row that draws it has to be in step with the
   * transcript. All that is left here is saying so when it fails.
   */
  function sendVoiceNote(blob: Blob, name: string): void {
    if (roomClosing) return
    void store.getState().actions.sendVoice(blob, name).catch((cause: unknown) => {
      report(cause, 'chat.actionFailed')
    })
  }

  async function sendVideoCircle(blob: Blob, name: string): Promise<void> {
    if (roomClosing) return
    try {
      const attachmentIds = await uploadAll({
        account,
        conversationId,
        files: [{ blob, name, compress: false }],
        caption: '',
        onProgress: () => {},
      })
      await store.getState().actions.sendDraft({ text: '', attachmentIds }, conversationId)
    } catch (cause) {
      report(cause, 'chat.actionFailed')
      throw cause
    }
  }

  function isRetryableVoiceMessage(message: MessageRecord): boolean {
    if (
      message.senderAccountId !== account.id ||
      message.status !== 'failed' ||
      message.attachments.length !== 1
    ) {
      return false
    }
    const attachmentId = message.attachments[0]
    if (attachmentId === undefined || !attachmentId.startsWith('local:')) {
      return false
    }
    const pending = usePendingVoiceStore.getState().notes[attachmentId]
    return pending !== undefined && pending.error !== null
  }

  function retryVoiceNote(message: MessageRecord): void {
    void store.getState().actions.retryVoice(message).catch((cause: unknown) => {
      report(cause, 'chat.actionFailed')
    })
  }

  function contextMenuItems(): DropdownItem[] {
    if (menu === null) {
      return []
    }
    const message = menu.message
    return buildMessageMenuItems(message, message.senderAccountId === account.id, t, {
      onRetry: isRetryableVoiceMessage(message) ? () => retryVoiceNote(message) : undefined,
      onEdit: () => {
        setEditing({ envelopeId: message.envelopeId, text: message.plaintext ?? '' })
      },
      onTogglePin: () => {
        void openPinOptions(message)
      },
      onCopy: () => {
        void copy(message)
      },
      onDelete: () => {
        setPendingDelete(message)
      },
    })
  }

  function discardAttachments(): void {
    attachmentsRef.current.forEach(releasePending)
    attachmentsRef.current = []
    setAttachments([])
    setCaption('')
    setUploadError(null)
    setUploadProgress(null)
  }

  /**
   * Uploads what is in the overlay and sends the message that names it.
   *
   * Files first and the message second, in that order: the recipients need the
   * keys before they need the message, or the first tap on a photo is an
   * attachment nobody can open.
   */
  async function sendAttachments(): Promise<void> {
    if (attachments.length === 0 || roomClosing || sendingAttachmentsRef.current) {
      return
    }
    sendingAttachmentsRef.current = true
    setUploadError(null)

    try {
      const attachmentIds = await uploadAll({
        account,
        conversationId,
        files: attachments.map((attachment) => ({
          blob: attachment.blob,
          name: attachment.name,
          compress: attachment.compress,
        })),
        caption,
        onProgress: setUploadProgress,
      })

      if (roomClosing) {
        setUploadError(t('chat.scheduled.roomClosing'))
        setUploadProgress(null)
        return
      }
      await store.getState().actions.sendDraft(
        { text: caption.trim(), attachmentIds },
        conversationId,
      )
      discardAttachments()
    } catch (cause) {
      console.error('[chat] the attachments were not sent', cause)
      setUploadError(describeCause(cause))
      setUploadProgress(null)
    } finally {
      sendingAttachmentsRef.current = false
    }
  }

  async function send(text: string): Promise<void> {
    if (roomClosing) return
    try {
      await store.getState().actions.sendText(text)
    } catch (cause) {
      report(cause, 'chat.actionFailed')
      // Rethrown so the composer keeps the text the user typed.
      throw cause
    }
  }

  async function scheduleMessage(text: string, delaySeconds: number): Promise<void> {
    if (roomClosing) return
    try {
      await store.getState().actions.sendText(text, nowSeconds() + delaySeconds)
      toast.notify({ kind: 'success', message: t('chat.scheduled.created') })
    } catch (cause) {
      report(cause, 'chat.actionFailed')
      throw cause
    }
  }

  function nudgePeer(): void {
    if (peerAccountId === null) return
    const client = getActiveClientOrNull()
    if (client?.isConnected !== true) {
      toast.notify({ kind: 'error', message: t('chat.nudge.offline') })
      return
    }
    try {
      client.sendNudge(conversationId, peerAccountId)
      const now = nowSeconds()
      setNudgeClock(now)
      setNudgeCooldownUntil(now + 30)
    } catch (cause) {
      report(cause, 'chat.actionFailed')
    }
  }

  function scheduleWarningForSeconds(delaySeconds: number): string | null {
    if (temporaryRoomExpiresAt === null) return null
    return nowSeconds() + delaySeconds >= temporaryRoomExpiresAt
      ? t('chat.scheduled.roomExpiresBeforeSend')
      : null
  }

  function roomRemainingLabel(): string {
    const seconds = Math.max(0, (temporaryRoomExpiresAt ?? expiryClock) - expiryClock)
    const days = Math.floor(seconds / 86_400)
    const hours = Math.floor((seconds % 86_400) / 3_600)
    const minutes = Math.floor((seconds % 3_600) / 60)
    return days > 0
      ? t('chat.scheduled.roomDurationDays', { days, hours })
      : t('chat.scheduled.roomDurationHours', { hours, minutes })
  }

  async function submitEdit(text: string): Promise<void> {
    const target = editing
    const message = target === null ? undefined : messages.find((m) => m.envelopeId === target.envelopeId)
    if (target === null || message === undefined) {
      setEditing(null)
      return
    }

    try {
      const editedAt = await applyEdit(account, message, text)
      await store.getState().actions.patchMessage(message.envelopeId, { plaintext: text, editedAt })
      setEditing(null)
    } catch (cause) {
      report(cause, 'chat.actionFailed')
      throw cause
    }
  }

  async function react(message: MessageRecord, emoji: string): Promise<void> {
    try {
      const reactions = await applyReaction(account, message, emoji)
      await store.getState().actions.patchMessage(message.envelopeId, { reactions })
    } catch (cause) {
      report(cause, 'chat.actionFailed')
    }
  }

  async function openPinOptions(message: MessageRecord): Promise<void> {
    try {
      const scopes = await getPinScopes(account.id, message.conversationId, message.messageId)
      setPinTarget({ message, ...scopes })
    } catch (cause) {
      report(cause, 'chat.actionFailed')
    }
  }

  function leaveUnavailableConversation(): void {
    if (onAccessRevoked !== undefined) {
      onAccessRevoked()
    } else {
      void navigate(ROUTES.app, { replace: true })
    }
  }

  async function refreshAfterStalePin(): Promise<void> {
    await store.getState().actions.loadConversations()
    const current = store.getState()
    if (current.error !== null) return
    if (!current.conversations.some((entry) => entry.id === conversationId)) {
      leaveUnavailableConversation()
      return
    }
    try {
      await refreshPins(account, conversationId)
      await pins.refresh()
    } catch (cause) {
      if (cause instanceof ApiError && cause.status === 404) {
        leaveUnavailableConversation()
      } else {
        console.warn('[chat] pins could not be refreshed after a stale action', cause)
      }
    }
  }

  function reportPinFailure(cause: unknown): void {
    report(cause, 'chat.actionFailed')
    if (cause instanceof ApiError && cause.status === 404) {
      setPinTarget(null)
      setPendingUnpin(null)
      void refreshAfterStalePin().catch((refreshError: unknown) => {
        console.warn('[chat] conversation access could not be refreshed after a stale pin', refreshError)
      })
    }
  }

  async function togglePinScope(scope: 'local' | 'global'): Promise<void> {
    const target = pinTarget
    if (target === null) return
    setBusy(true)
    try {
      const wasPinned = target[scope]
      if (scope === 'local') {
        if (wasPinned) {
          await unpinMessageLocally(account.id, target.message.conversationId, target.message.messageId, target.message.envelopeId)
        } else {
          await pinMessageLocally(account.id, target.message.conversationId, target.message.messageId, target.message.envelopeId)
        }
      } else if (wasPinned) {
        await unpinOnServer(account, target.message.conversationId, target.message.messageId)
        await unpinMessage(account.id, target.message.conversationId, target.message.messageId, target.message.envelopeId)
      } else {
        await pinOnServer(account, target.message.conversationId, target.message.messageId)
        await pinMessage(account.id, target.message.conversationId, target.message.messageId, target.message.envelopeId)
      }

      const next = { ...target, [scope]: !wasPinned }
      await store.getState().actions.patchMessage(target.message.envelopeId, {
        isPinned: next.local || next.global,
      })
      await pins.refresh()
      setPinTarget(null)
      toast.notify({
        kind: 'success',
        message: wasPinned ? t('chat.pinned.removed') : t('chat.pinned.added'),
      })
    } catch (cause) {
      reportPinFailure(cause)
    } finally {
      setBusy(false)
    }
  }

  async function confirmUnpin(): Promise<void> {
    const target = pendingUnpin
    if (target === null) return
    setBusy(true)
    try {
      const scopes = await getPinScopes(account.id, target.conversationId, target.messageId)
      if (scopes.global) {
        await unpinOnServer(account, target.conversationId, target.messageId)
        await unpinMessage(account.id, target.conversationId, target.messageId, target.envelopeId)
      }
      if (scopes.local) {
        await unpinMessageLocally(account.id, target.conversationId, target.messageId, target.envelopeId)
      }
      const remainingScopes = await getPinScopes(account.id, target.conversationId, target.messageId)
      await store.getState().actions.patchMessage(target.envelopeId, {
        isPinned: remainingScopes.local || remainingScopes.global,
      })
      await pins.refresh()
      setPendingUnpin(null)
      toast.notify({ kind: 'success', message: t('chat.pinned.removed') })
    } catch (cause) {
      reportPinFailure(cause)
    } finally {
      setBusy(false)
    }
  }

  async function copy(message: MessageRecord): Promise<void> {
    if (message.plaintext === null) {
      return
    }
    try {
      await navigator.clipboard.writeText(message.plaintext)
      toast.notify({ kind: 'success', message: t('chat.copied') })
    } catch (cause) {
      report(cause, 'chat.actionFailed')
    }
  }

  async function confirmDeleteMessage(): Promise<void> {
    const message = pendingDelete
    if (message === null) {
      return
    }
    setBusy(true)
    try {
      await applyDelete(account, message)
      await store.getState().actions.removeMessage(message.envelopeId)
      setPendingDelete(null)
    } catch (cause) {
      report(cause, 'chat.actionFailed')
    } finally {
      setBusy(false)
    }
  }

  async function chooseMute(choice: MuteChoice): Promise<void> {
    try {
      if (choice.kind === 'unmute') {
        await unmuteConversation(account, conversationId)
      } else {
        await muteConversation(account, conversationId, choice.durationSeconds)
      }
      await store.getState().actions.loadConversations()
    } catch (cause) {
      report(cause, 'chat.actionFailed')
    }
  }

  async function toggleContact(): Promise<void> {
    const profile = peer.profile
    if (peerAccountId === null || profile === null) {
      toast.notify({ kind: 'error', message: t('chat.contact.unavailable') })
      return
    }

    try {
      if (profile.isContact) {
        await removeContact(account, peerAccountId)
      } else {
        await addContact(account, {
          targetFhNumber: profile.fhNumber,
          localUsername: profile.username,
        })
      }
      peer.refreshProfile()
      conversationView.refresh()
      toast.notify({
        kind: 'success',
        message: profile.isContact ? t('chat.contact.removed') : t('chat.contact.added'),
      })
    } catch (cause) {
      report(cause, 'chat.actionFailed')
    }
  }

  async function clearHistory(): Promise<void> {
    setBusy(true)
    try {
      const newest = await clearConversationHistory(account.id, conversationId)
      if (newest > 0) {
        // Saved Messages are replayed from the server, so the point the history
        // was cut at has to be remembered or it comes straight back.
        await setHistoryCursor(account.id, conversationId, newest)
      }
      store.getState().actions.dropConversationMessages(conversationId)
      await store.getState().actions.loadConversations()
      setConfirming(null)
      toast.notify({ kind: 'success', message: t('chat.menu.cleared') })
    } catch (cause) {
      report(cause, 'chat.actionFailed')
    } finally {
      setBusy(false)
    }
  }

  async function deleteChat(): Promise<void> {
    setBusy(true)
    try {
      await deleteConversationLocally(account.id, conversationId)
      await hideConversation(account.id, conversationId)
      await store.getState().actions.loadConversations()
      setConfirming(null)
      void navigate(ROUTES.app, { replace: true })
    } catch (cause) {
      report(cause, 'chat.actionFailed')
    } finally {
      setBusy(false)
    }
  }

  function headerMenuItems(): DropdownItem[] {
    const kind = conversation?.kind ?? null
    const withCalls = kind === 'direct'
    const muted = isMuteActive(conversation?.mutedUntil ?? null)

    return [
      ...(withCalls
        ? [
            {
              id: 'audio-call',
              label: t('call.audio'),
              icon: Phone,
              onSelect: () => {
                beginCall(false)
              },
            },
            {
              id: 'video-call',
              label: t('call.video'),
              icon: Video,
              onSelect: () => {
                beginCall(true)
              },
            },
          ]
        : []),
      ...(kind === 'direct'
        ? [
            {
              id: 'contact',
              label: peer.profile?.isContact === true ? t('chat.contact.remove') : t('chat.contact.add'),
              icon: peer.profile?.isContact === true ? UserRoundMinus : UserRoundPlus,
              disabled: peer.profile === null,
              onSelect: () => {
                void toggleContact()
              },
            },
            {
              id: 'nudge',
              label: t('chat.nudge.action'),
              icon: Hand,
              disabled: peerAccountId === null || nudgeCooldownUntil > nudgeClock,
              onSelect: nudgePeer,
            },
          ]
        : []),
      ...(kind === 'direct' || kind === 'group'
        ? [{
            id: 'scheduled-messages',
            label: t('chat.scheduled.manage'),
            icon: CalendarClock,
            onSelect: () => setScheduledOpen(true),
          }]
        : []),
      {
        id: 'mute',
        label: muted ? t('mute.unmute') : t('chatList.menu.mute'),
        icon: VolumeX,
        onSelect: () => {
          setMuteOpen(true)
        },
      },
      {
        id: 'clear',
        label: t('chat.menu.clearHistory'),
        icon: Eraser,
        onSelect: () => {
          setConfirming('clear')
        },
      },
      {
        id: 'delete',
        label: t('chat.menu.delete'),
        icon: Trash2,
        danger: true,
        onSelect: () => {
          setConfirming('delete')
        },
      },
    ]
  }

  if (!loadingConversation && conversation === null) {
    return (
      <div className="flex min-h-0 flex-1 flex-col bg-bg">
        <EmptyState
          icon={MessageSquare}
          title={t('chat.notFound')}
          description={t('chat.notFoundHint')}
          action={
            <button
              type="button"
              onClick={() => {
                void navigate(ROUTES.app)
              }}
              className="cursor-pointer text-sm font-medium text-accent hover:underline"
            >
              {t('chat.back')}
            </button>
          }
        />
      </div>
    )
  }

  const bannerVisible = pins.pins.length > 0 && !searchOpen
  // The conversation whose profile the dialog would show: a group or a channel,
  // and null for every other kind.
  const profileTarget =
    conversation !== null && (conversation.kind === 'group' || conversation.kind === 'channel')
      ? conversation
      : null

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-bg">
      <ChatHeader
        account={account}
        title={title}
        subtitle={subtitle}
        avatarUrl={avatarUrl}
        privateAvatar={conversation?.kind === 'group' || conversation?.kind === 'channel'}
        onAvatarNotFound={onAvatarNotFound}
        onOpenProfile={
          profileTarget === null && peerAccountId === null ? undefined : openIdentity
        }
        onBack={() => {
          void navigate(ROUTES.app)
        }}
        searchOpen={searchOpen}
        onToggleSearch={() => {
          if (searchOpen) {
            // Closing the search hands the caret back to the composer, which is
            // where the user is going next.
            setSearchOpen(false)
            setFocusToken((token) => token + 1)
            return
          }
          setSearchOpen(true)
        }}
        canCall={conversation?.kind === 'direct'}
        onStartCall={beginCall}
        menuItems={headerMenuItems()}
      />

      {isGroup && (temporaryRoomExpiresAt !== null || conversation?.closedAt != null) ? (
        <div className={roomClosing
          ? 'flex items-center gap-2 border-b border-danger/30 bg-danger/5 px-3 py-1.5 text-xs text-danger'
          : 'flex items-center gap-2 border-b border-border bg-bg-elevated px-3 py-1.5 text-xs text-fg-muted'}
          role={roomClosing ? 'status' : undefined}>
          <Clock3 className="size-3.5 shrink-0" aria-hidden />
          {roomClosing ? t('chat.scheduled.roomClosing') : t('chat.scheduled.roomExpiresIn', { time: roomRemainingLabel() })}
        </div>
      ) : null}

      {bannerVisible ? (
        <PinnedBanner
          pins={pins.pins}
          senderNameFor={senderNameFor}
          index={pins.index}
          onSelect={pins.setIndex}
          onJump={(message) => {
            jumpTo(message.envelopeId)
          }}
          onUnpin={setPendingUnpin}
        />
      ) : null}

      <div className="relative flex min-h-0 flex-1 flex-col">
        {searchOpen ? (
          <ChatSearchOverlay
            search={search}
            language={i18n.language}
            senderNameFor={senderNameFor}
            onJump={(message) => {
              jumpTo(message.envelopeId)
            }}
            onClose={() => {
              setSearchOpen(false)
              setFocusToken((token) => token + 1)
            }}
          />
        ) : null}

        {historyError && !loadingMessages ? <div className="px-3 py-2"><PanelError message={historyError} onRetry={() => {
          if (messages.length === 0 && !hasOlder) void store.getState().actions.openConversation(conversationId)
          else void store.getState().actions.loadOlderMessages()
        }} /></div> : null}
        <MessageList
          ref={listRef}
          messages={messages}
          loading={loadingMessages}
          hasOlder={hasOlder}
          onLoadOlder={() => {
            void store.getState().actions.loadOlderMessages()
          }}
          senderNames={transcriptSenderNames}
          senderTags={senderTags}
          showSenderNames={isGroup}
          selfAccountId={account.id}
          language={i18n.language}
          readWatermark={readUpTo}
          highlightedId={highlight?.id ?? null}
          onMessageMenu={(message, x, y) => {
            setMenu({ message, x, y })
          }}
          onToggleReaction={(message, emoji) => {
            void react(message, emoji)
          }}
          onOpenAttachment={(url, mime) => {
            setViewer({ url, mime })
          }}
          extraContent={isGroup && (polls.loading || polls.error !== null || polls.polls.length > 0) ? (
            <div className="flex flex-col gap-3 py-3">
              {polls.error ? <div role="alert" className="flex items-center justify-between gap-2 rounded-lg border border-danger/30 bg-danger/5 px-3 py-2 text-xs text-danger">
                <span>{polls.error}</span><button type="button" className="cursor-pointer underline" onClick={() => { void polls.reload() }}>{t('common.retry')}</button>
              </div> : null}
              {polls.loading && polls.polls.length === 0 ? <p className="text-center text-xs text-fg-muted">{t('polls.loading')}</p> : null}
              {polls.hasOlder ? <Button variant="secondary" size="sm" loading={polls.loadingOlder} onClick={() => { void polls.loadOlder() }}>{t('polls.older')}</Button> : null}
              {polls.polls.map((poll) => <PollCard key={poll.item.id} view={poll} selfAccountId={account.id} actions={{
                onVote: polls.vote,
                onProposeOption: polls.proposeOption,
                onRemoveOption: polls.removeOption,
                onStop: polls.stop,
                onRemove: polls.remove,
              }} />)}
            </div>
          ) : undefined}
        />
      </div>

      {conversation === null ? null : (
        <MessageComposer
          // Remounting on a new edit target is what refills the field; see the
          // component's initial state.
          key={editing?.envelopeId ?? 'new-message'}
          onTyping={reportTyping}
          editing={editing}
          onCancelEdit={() => {
            setEditing(null)
          }}
          onSend={send}
          onSchedule={conversation.kind === 'direct' || conversation.kind === 'group' ? scheduleMessage : undefined}
          onCreatePoll={conversation.kind === 'group' ? () => setPollComposerOpen(true) : undefined}
          scheduleWarningForSeconds={conversation.kind === 'group' ? scheduleWarningForSeconds : undefined}
          onSubmitEdit={submitEdit}
          onPickFile={(file) => {
            void addAttachment(file)
          }}
          onVoiceRecorded={sendVoiceNote}
          onVideoCircleRecorded={sendVideoCircle}
          disabled={loadingConversation || roomClosing}
          focusToken={focusToken}
        />
      )}

      <CreatePollDialog
        open={pollComposerOpen}
        onClose={() => setPollComposerOpen(false)}
        onCreate={async (metadata, settings) => {
          const created = await polls.create(metadata, settings)
          if (!created.historySynced) toast.notify({ kind: 'error', message: t('polls.create.historySyncFailed') })
          return created
        }}
      />

      {conversation === null || (conversation.kind !== 'direct' && conversation.kind !== 'group') ? null : (
        <ScheduledMessagesDialog
          open={scheduledOpen}
          onClose={() => setScheduledOpen(false)}
          account={account}
          conversationId={conversationId}
          version={scheduledVersion}
          onCancelled={(envelopeIds) => {
            const scheduledRow = store.getState().messages.find(
              (message) => message.status === 'scheduled' && envelopeIds.includes(message.envelopeId),
            )
            if (scheduledRow !== undefined) {
              void store.getState().actions.removeMessage(scheduledRow.envelopeId)
            }
          }}
          onUnconfirmed={(envelopeIds) => {
            for (const envelopeId of envelopeIds) {
              void store.getState().actions.patchMessage(envelopeId, { status: 'unconfirmed' })
                .catch((error: unknown) => console.warn('[chat] scheduled status could not be updated', error))
            }
          }}
        />
      )}

      <AttachmentComposer
        open={attachments.length > 0}
        attachments={attachments}
        caption={caption}
        onCaptionChange={setCaption}
        onToggleCompress={(id, compress) => {
          updateAttachments((current) => current.map((entry) => (entry.id === id ? { ...entry, compress } : entry)))
        }}
        onRemove={(id) => {
          updateAttachments((current) => current.filter((entry) => {
            if (entry.id !== id) return true
            releasePending(entry)
            return false
          }))
        }}
        progress={uploadProgress}
        error={uploadError}
        disabled={roomClosing}
        onSend={() => {
          void sendAttachments()
        }}
        onClose={discardAttachments}
      />

      <AttachmentViewer
        open={viewer !== null}
        url={viewer?.url ?? null}
        mime={viewer?.mime ?? null}
        onClose={() => {
          setViewer(null)
        }}
      />

      <ContextMenu
        open={menu !== null}
        x={menu?.x ?? 0}
        y={menu?.y ?? 0}
        items={contextMenuItems()}
        reactions={
          menu === null
            ? []
            : buildReactionOptions(menu.message, account.id, t, (emoji) => {
                void react(menu.message, emoji)
              })
        }
        onClose={() => {
          setMenu(null)
        }}
      />

      <MuteDialog
        open={muteOpen}
        muted={isMuteActive(conversation?.mutedUntil ?? null)}
        title={title}
        onClose={() => {
          setMuteOpen(false)
        }}
        onChoose={(choice) => {
          void chooseMute(choice)
        }}
      />

      <Modal
        open={pinTarget !== null}
        onClose={() => setPinTarget(null)}
        title={t('chat.pinned.chooseScope')}
        footer={pinTarget === null ? undefined : (
          <>
            <Button variant="secondary" disabled={busy} onClick={() => setPinTarget(null)}>
              {t('common.cancel')}
            </Button>
            <Button variant="secondary" disabled={busy} onClick={() => { void togglePinScope('local') }}>
              {t(pinTarget.local ? 'chat.pinned.removeLocal' : 'chat.pinned.local')}
            </Button>
            <Button disabled={busy} onClick={() => { void togglePinScope('global') }}>
              {t(pinTarget.global ? 'chat.pinned.removeGlobal' : 'chat.pinned.global')}
            </Button>
          </>
        )}
      >
        <p className="text-sm text-fg-muted">{t('chat.pinned.chooseScope')}</p>
      </Modal>

      <ConfirmDialog
        open={pendingUnpin !== null}
        title={t('chat.pinned.confirmUnpin')}
        description={t('chat.pinned.confirmUnpinHint')}
        confirmLabel={t('chat.menu.unpin')}
        busy={busy}
        onConfirm={() => {
          void confirmUnpin()
        }}
        onClose={() => {
          setPendingUnpin(null)
        }}
      />

      <ConfirmDialog
        open={confirming === 'clear'}
        title={t('chat.menu.clearHistory')}
        description={t('chat.menu.clearHistoryHint')}
        confirmLabel={t('chat.menu.clearHistory')}
        danger
        busy={busy}
        onConfirm={() => {
          void clearHistory()
        }}
        onClose={() => {
          setConfirming(null)
        }}
      />

      <ConfirmDialog
        open={confirming === 'delete'}
        title={t('chat.menu.delete')}
        description={t('chat.menu.deleteHint')}
        confirmLabel={t('chat.menu.delete')}
        danger
        busy={busy}
        onConfirm={() => {
          void deleteChat()
        }}
        onClose={() => {
          setConfirming(null)
        }}
      />

      <ConfirmDialog
        open={pendingDelete !== null}
        title={t('chat.menu.deleteMessage')}
        description={t('chat.menu.deleteMessageHint')}
        confirmLabel={t('chat.menu.deleteMessage')}
        danger
        busy={busy}
        onConfirm={() => {
          void confirmDeleteMessage()
        }}
        onClose={() => {
          setPendingDelete(null)
        }}
      />

      {profileTarget === null ? null : (
        <ConversationProfileModal
          open={profileOpen}
          account={account}
          conversation={profileTarget}
          avatarUrl={avatarUrl}
          onAccessRevoked={onAccessRevoked}
          onClose={() => {
            setProfileOpen(false)
          }}
          onOpenSettings={() => {
            // Closed here rather than in the screen it opens: the dialog is this
            // screen's state, and a route change does not unmount ChatScreen.
            setProfileOpen(false)
            void navigate(conversationSettingsPath(conversationId))
          }}
          onLeft={() => {
            setProfileOpen(false)
            void navigate(ROUTES.app, { replace: true })
          }}
        />
      )}
    </div>
  )
}
