import { useStore } from 'zustand'
import { uploadChannelAttachment } from '../attachments/channel'
import { releasePending, type PendingAttachment } from '../attachments/prepare'
import type { UploadProgress } from '../attachments/send'
import { AttachmentComposer } from '../components/chat/AttachmentComposer'
import { MessageComposer } from '../components/chat/MessageComposer'
import { CreatePollDialog } from '../components/chat/CreatePollDialog'
import { PollCard } from '../components/chat/PollCard'
import { fileToWebp, MESSAGE_IMAGE } from '../utils/image'
import { ChannelPostCard } from '../components/conversation/ChannelPostCard'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { canPublish, getChannel } from '../api/channels'
import { listConversations } from '../api/conversations'
import { ApiError } from '../api/errors'
import { resolveAvatarUrl } from '../api/avatars'
import { createChannelPost, deleteChannelPost, editChannelPost, getChannelPost, getPostDiscussion, listChannelPosts, listPinnedPosts, pinChannelPost, unpinChannelPost, type ChannelPost, type CreatePostInput } from '../api/channel_posts'
import { ConversationProfileModal } from '../components/profile/ConversationProfileModal'
import { ScreenHeader } from '../components/layout/ScreenHeader'
import { Button } from '../components/ui/Button'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { PanelError } from '../components/settings/PanelError'
import { PanelSkeleton } from '../components/settings/PanelSkeleton'
import { useAccountResource } from '../hooks/useAccountResource'
import { useActionReporter } from '../hooks/useActionReporter'
import { useSenderNames } from '../hooks/useSenderNames'
import { useConversationPolls } from '../hooks/useConversationPolls'
import { useToast } from '../hooks/useToast'
import { chatPath, conversationSettingsPath, ROUTES } from '../router/paths'
import { requireAccountStore } from '../state/accountRegistry'
import { channelFeedKey, EMPTY_CHANNEL_POSTS, useChannelPostsStore } from '../state/channelPostsStore'
import type { ConversationRecord, MessageRecord } from '../storage/db'
import { getPollMessageCopies } from '../storage/messages'
import type { Account } from '../types'
import { describeCause } from '../utils/errors'
import { ShieldAlert } from 'lucide-react'
import { EmptyState } from '../components/ui/EmptyState'

type PendingPostSubmission = { body: string; idempotencyKey: string }

function getIdempotencyKey(
  pending: { current: PendingPostSubmission | null },
  input: CreatePostInput,
): string {
  const body = JSON.stringify(input)
  if (pending.current?.body === body) return pending.current.idempotencyKey
  const idempotencyKey = crypto.randomUUID()
  pending.current = { body, idempotencyKey }
  return idempotencyKey
}

function clearIdempotencyKey(
  pending: { current: PendingPostSubmission | null },
  idempotencyKey: string,
): void {
  if (pending.current?.idempotencyKey === idempotencyKey) pending.current = null
}

export function ChannelScreen({ account, conversation }: { account: Account; conversation: ConversationRecord }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const fail = useActionReporter('channel-posts')
  const toast = useToast()
  const channelId = conversation.id
  const accountStore = requireAccountStore(account.id)
  const metadataVersion = useStore(accountStore, (state) => state.conversationVersions[channelId] ?? 0)
  const [pollMessages, setPollMessages] = useState<MessageRecord[]>([])
  const polls = useConversationPolls(account, channelId, true, pollMessages)
  const refreshVersion = useChannelPostsStore((state) => state.refreshVersions[account.id] ?? 0)
  const load = useCallback(async (current: Account) => {
    const snapshot = useChannelPostsStore.getState().feeds[channelFeedKey(current.id, channelId)] ?? EMPTY_CHANNEL_POSTS
    const [posts, pinned, publish, detail, conversations] = await Promise.all([
      listChannelPosts(current, channelId), listPinnedPosts(current, channelId), canPublish(current, channelId),
      getChannel(current, channelId), listConversations(current),
    ])
    const membership = conversations.find((entry) => entry.id === channelId)
    if (membership === undefined) {
      throw new ApiError({ status: 404, code: 'not_found', message: 'channel is not in the current account list', details: null })
    }
    return { posts, pinned, publish, detail: { ...detail, avatarUrl: membership.avatarUrl }, snapshot }
  }, [channelId])
  const resource = useAccountResource(account, load, `${channelId}:${metadataVersion}:${refreshVersion}`, {
    staleWhileRevalidate: false,
    clearCacheOnNotFound: true,
  })
  const cached = useChannelPostsStore((state) => state.feeds[channelFeedKey(account.id, channelId)] ?? EMPTY_CHANNEL_POSTS)
  const posts = useMemo(() => resource.data === null
    ? []
    : [...new Map([...resource.data.posts, ...cached].map((post) => [post.id, post])).values()].sort((a, b) => b.id.localeCompare(a.id)), [cached, resource.data])
  const names = useSenderNames(account, posts.filter((post) => post.authorType === 'account').map((post) => post.authorId), 200)
  const [older, setOlder] = useState<{ before: string; done: boolean } | null>(null)
  const [pageError, setPageError] = useState<string | null>(null)
  const [files, setFiles] = useState<PendingAttachment[]>([])
  const pendingFiles = useRef<PendingAttachment[]>([])
  const uploads = useRef(new Map<string, string>())
  const [progress, setProgress] = useState<UploadProgress | null>(null)
  const [caption, setCaption] = useState('')
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [value, setValue] = useState('')
  const textPostSubmission = useRef<PendingPostSubmission | null>(null)
  const attachmentPostSubmission = useRef<PendingPostSubmission | null>(null)
  const [editing, setEditing] = useState<ChannelPost | null>(null)
  const [deleting, setDeleting] = useState<ChannelPost | null>(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const [accessRevoked, setAccessRevoked] = useState(false)
  const [pollComposerOpen, setPollComposerOpen] = useState(false)
  const pendingPinnedPostId = useRef<string | null>(null)
  const pinnedPostRequest = useRef(false)
  const [busy, setBusy] = useState(false)
  const lock = useRef(false)
  const canPost = resource.data?.publish === true
  const title = resource.data?.detail.title ?? t('conversation.channel')

  useEffect(() => {
    let cancelled = false
    void getPollMessageCopies(account.id, channelId)
      .then((messages) => { if (!cancelled) setPollMessages(messages) })
      .catch((cause: unknown) => console.warn('[polls] cached channel message copies could not be loaded', cause))
    return () => { cancelled = true }
  }, [account.id, channelId])

  const newestId = posts[0]?.id
  useEffect(() => {
    if (!resource.data) return
    useChannelPostsStore.getState().reconcile(account.id, channelId, resource.data.posts, resource.data.snapshot)
  }, [account.id, channelId, resource.data])
  useEffect(() => {
    if (newestId) void requireAccountStore(account.id).getState().actions.markRead(channelId)
  }, [account.id, channelId, newestId])
  const reload = resource.reload
  // Refresh after returning to the tab: edits/deletes have no dedicated WS event.
  useEffect(() => {
    const onFocus = () => reload()
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [reload])

  useEffect(() => {
    if (!resource.notFound && !accessRevoked) return
    useChannelPostsStore.getState().clearConversation(account.id, channelId)
    void requireAccountStore(account.id).getState().actions.loadConversations()
  }, [account.id, accessRevoked, channelId, resource.notFound])

  useEffect(() => {
    const postId = pendingPinnedPostId.current
    if (postId === null) return
    const element = document.getElementById(`channel-post-${postId}`)
    if (!element) return
    element.scrollIntoView({ behavior: 'smooth', block: 'center' })
    pendingPinnedPostId.current = null
  }, [posts])

  useEffect(() => () => { pendingFiles.current.forEach(releasePending) }, [])

  if (resource.notFound || accessRevoked) {
    return <div className="flex min-h-0 flex-1 flex-col bg-bg">
      <EmptyState icon={ShieldAlert} title={t('conversation.privateUnavailable')}
        action={<Button variant="secondary" onClick={() => { void navigate(ROUTES.app, { replace: true }) }}>{t('chat.back')}</Button>} />
    </div>
  }
  if (resource.data === null) {
    return <div className="flex min-h-0 flex-1 flex-col bg-bg p-4">
      {resource.error === null ? <PanelSkeleton /> : <PanelError message={resource.error} onRetry={resource.reload} />}
    </div>
  }

  function refreshAfterStaleChannelAction(): void {
    resource.reload()
    const store = requireAccountStore(account.id)
    void store.getState().actions.loadConversations().then(() => {
      if (!store.getState().conversations.some((entry) => entry.id === channelId)) {
        setAccessRevoked(true)
      }
    }).catch((cause: unknown) => {
      console.warn('[channel] access could not be refreshed after a stale action', cause)
    })
  }

  async function mutate(work: () => Promise<void>, rethrow = false): Promise<void> {
    if (lock.current) {
      if (rethrow) throw new Error(t('chat.actionFailed'))
      return
    }
    lock.current = true; setBusy(true)
    try { await work() } catch (cause) {
      fail(cause)
      if (cause instanceof ApiError && (cause.status === 403 || cause.status === 404)) {
        refreshAfterStaleChannelAction()
      }
      if (rethrow) throw cause
    }
    finally { lock.current = false; setBusy(false) }
  }
  async function openPinnedPost(post: ChannelPost): Promise<void> {
    const element = document.getElementById(`channel-post-${post.id}`)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    if (pinnedPostRequest.current) return
    pinnedPostRequest.current = true
    try {
      const detail = await getChannelPost(account, post.id)
      pendingPinnedPostId.current = post.id
      useChannelPostsStore.getState().merge(account.id, channelId, [detail], true)
    } catch (cause) {
      fail(cause)
    } finally {
      pinnedPostRequest.current = false
    }
  }
  async function submit(input: string): Promise<void> {
    const text = input.trim()
    if (!text || [...text].length > 4096) {
      const cause = new Error(t('channelFeed.textLimit'))
      fail(cause); throw cause
    }
    await mutate(async () => {
      if (editing) {
        await editChannelPost(account, editing.id, text)
        useChannelPostsStore.getState().merge(account.id, channelId, [{ ...editing, text, editedAt: Math.floor(Date.now() / 1000) }], true)
      } else {
        const input: CreatePostInput = { text, attachmentIds: [], replyToPostId: null, forwardFrom: null }
        const idempotencyKey = getIdempotencyKey(textPostSubmission, input)
        const post = await createChannelPost(account, channelId, input, idempotencyKey)
        clearIdempotencyKey(textPostSubmission, idempotencyKey)
        useChannelPostsStore.getState().merge(account.id, channelId, [post], true)
      }
      if (!editing) setValue('')
      setEditing(null)
      requireAccountStore(account.id).setState((state) => ({ messagesVersion: state.messagesVersion + 1 }))
    }, true)
  }
  function replaceFiles(next: PendingAttachment[]): void {
    attachmentPostSubmission.current = null
    pendingFiles.current = next
    setFiles(next)
  }
  function clearFiles(): void {
    attachmentPostSubmission.current = null
    pendingFiles.current.forEach(releasePending)
    replaceFiles([]); uploads.current.clear(); setCaption(''); setUploadError(null); setProgress(null)
  }
  function addFile(file: File): PendingAttachment | null {
    if (busy || !canPost) return null
    if (pendingFiles.current.length >= 10) { fail(new Error(t('channelFeed.fileLimit'))); return null }
    const pending: PendingAttachment = { id: crypto.randomUUID(), blob: file, name: file.name,
      compress: false, compressedSize: null, previewUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : null }
    replaceFiles([...pendingFiles.current, pending])
    return pending
  }
  async function sendFiles(input = caption): Promise<void> {
    const batch = [...pendingFiles.current]
    if (batch.length === 0 || lock.current) return
    // Keep attachment-only posts captionless, just like ordinary chat sends.
    // Synthetic labels such as "File" or "Voice message" should not become
    // visible post text when the user did not enter a caption.
    const text = input.trim()
    if ([...text].length > 4096) { setUploadError(t('channelFeed.textLimit')); return }
    setUploadError(null)
    await mutate(async () => {
      try {
        const attachmentIds: string[] = []
        for (const [index, file] of batch.entries()) {
          const key = `${file.id}:${file.compress}`
          let id = uploads.current.get(key)
          setProgress({ fileIndex: index, fileCount: batch.length, fraction: 0 })
          if (!id) {
            const blob = file.compress && file.blob.type.startsWith('image/')
              ? new Blob([(await fileToWebp(new File([file.blob], file.name), MESSAGE_IMAGE)).slice()], { type: 'image/webp' }) : file.blob
            id = await uploadChannelAttachment(account, channelId, blob, (fraction) => setProgress({ fileIndex: index, fileCount: batch.length, fraction }))
            uploads.current.set(key, id)
          }
          attachmentIds.push(id)
        }
        const input: CreatePostInput = { text, attachmentIds, replyToPostId: null, forwardFrom: null }
        const idempotencyKey = getIdempotencyKey(attachmentPostSubmission, input)
        const post = await createChannelPost(account, channelId, input, idempotencyKey)
        clearIdempotencyKey(attachmentPostSubmission, idempotencyKey)
        useChannelPostsStore.getState().merge(account.id, channelId, [post], true)
        requireAccountStore(account.id).setState((state) => ({ messagesVersion: state.messagesVersion + 1 }))
        clearFiles()
      } catch (cause) { setUploadError(describeCause(cause)); setProgress(null); throw cause }
    })
  }
  async function more(): Promise<void> {
    await mutate(async () => {
      try {
        const cursor = older?.before ?? resource.data?.posts.at(-1)?.id
        if (!cursor) return
        const snapshot = useChannelPostsStore.getState().feeds[channelFeedKey(account.id, channelId)] ?? EMPTY_CHANNEL_POSTS
        const rows = await listChannelPosts(account, channelId, { before: cursor })
        useChannelPostsStore.getState().reconcile(account.id, channelId, rows, snapshot, cursor)
        setOlder({ before: rows.at(-1)?.id ?? cursor, done: rows.length < 50 })
        setPageError(null)
      } catch (cause) { setPageError(describeCause(cause)) }
    })
  }
  const pinned = resource.data?.pinned ?? []
  return <div className="flex min-h-0 flex-1 flex-col bg-bg text-fg">
    <ScreenHeader title={title} subtitle={t('channelFeed.title')} onBack={() => { void navigate(ROUTES.app) }}
      actions={<Button variant="ghost" size="sm" onClick={() => setProfileOpen(true)}>{t('channelFeed.profile')}</Button>} />
    <div className="min-h-0 flex-1 overflow-y-auto p-4">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-3">
        {resource.error ? <PanelError message={resource.error} onRetry={resource.reload} /> : null}
        {resource.data === null && !resource.error ? <PanelSkeleton /> : null}
        {pinned.length ? <div className="flex flex-col gap-1 rounded-xl border border-border p-3">
          <p className="text-xs font-medium text-fg-muted">{t('channelFeed.pinned')}</p>
          {pinned.map((post) => <button key={post.id} className="truncate text-left text-sm text-accent" onClick={() => { void openPinnedPost(post) }}>{post.text}</button>)}
        </div> : null}
        {resource.data && posts.length === 0 && polls.polls.length === 0 && !polls.loading ? <p className="py-8 text-center text-sm text-fg-muted">{t('channelFeed.empty')}</p> : null}
        {polls.error ? <div role="alert" className="flex items-center justify-between gap-2 rounded-lg border border-danger/30 bg-danger/5 px-3 py-2 text-xs text-danger">
          <span>{polls.error}</span><button type="button" className="cursor-pointer underline" onClick={() => { void polls.reload() }}>{t('common.retry')}</button>
        </div> : null}
        {polls.loading && polls.polls.length === 0 ? <p className="text-center text-xs text-fg-muted">{t('polls.loading')}</p> : null}
        {[...polls.polls].reverse().map((poll) => <PollCard key={poll.item.id} view={poll} selfAccountId={account.id} actions={{
          onVote: polls.vote,
          onProposeOption: polls.proposeOption,
          onRemoveOption: polls.removeOption,
          onStop: polls.stop,
          onRemove: polls.remove,
        }} />)}
        {polls.hasOlder ? <Button className="self-center" variant="secondary" size="sm" loading={polls.loadingOlder} onClick={() => { void polls.loadOlder() }}>{t('polls.older')}</Button> : null}
        {posts.map((post) => <ChannelPostCard
          key={post.id}
          account={account}
          post={post}
          authorName={post.authorType === 'bot' ? t('bots.title') : names.get(post.authorId) ?? t('chatList.unknownPeer')}
          canManage={canPost}
          discussionEnabled={resource.data?.detail.linkedGroupConversationId != null}
          onDiscussion={() => { void mutate(async () => {
            const discussion = await getPostDiscussion(account, post.id)
            if (discussion.linkedGroupId) {
              await requireAccountStore(account.id).getState().actions.loadConversations()
              void navigate(chatPath(discussion.linkedGroupId))
            }
          }) }}
          onEdit={() => setEditing(post)}
          onStaleAccess={refreshAfterStaleChannelAction}
          onTogglePin={() => { void mutate(async () => {
            if (post.pinnedAt) await unpinChannelPost(account, post.id); else await pinChannelPost(account, post.id)
            useChannelPostsStore.getState().merge(account.id, channelId, [{ ...post, pinnedAt: post.pinnedAt ? null : Math.floor(Date.now() / 1000) }], true)
            resource.reload()
          }) }}
          onDelete={() => setDeleting(post)}
        />)}
        {pageError ? <PanelError message={pageError} onRetry={() => { void more() }} /> : null}
        {resource.data && !older?.done && resource.data.posts.length >= 50 ? <Button variant="secondary" size="sm" loading={busy} onClick={() => { void more() }}>{t('channelFeed.older')}</Button> : null}
        {resource.data ? <Button variant="ghost" size="sm" disabled={busy} onClick={resource.reload}>{t('channelFeed.refresh')}</Button> : null}
      </div>
    </div>
    {canPost || editing ? <MessageComposer key={editing?.id ?? 'new-message'}
      initialDraft={value} onDraftChange={editing ? undefined : (next) => {
        if (next !== value) textPostSubmission.current = null
        setValue(next)
      }}
      editing={editing ? { envelopeId: editing.id, text: editing.text } : null}
      onCancelEdit={() => setEditing(null)} onSubmitEdit={submit} onSend={submit}
      onPickFile={addFile} onVoiceRecorded={(blob, name) => {
        if (addFile(new File([blob], name, { type: blob.type }))) {
          void sendFiles('')
        }
      }} onVideoCircleRecorded={async (blob, name) => {
        if (addFile(new File([blob], name, { type: blob.type }))) {
          await sendFiles('')
        }
      }} disabled={busy || resource.data === null} focusToken={0} onTyping={() => {}}
      onCreatePoll={canPost ? () => setPollComposerOpen(true) : undefined} /> : null}
    <AttachmentComposer open={files.length > 0} attachments={files} caption={caption} onCaptionChange={(next) => {
      if (next !== caption) attachmentPostSubmission.current = null
      setCaption(next)
    }}
      onToggleCompress={(id, compress) => replaceFiles(pendingFiles.current.map((file) => file.id === id ? { ...file, compress } : file))}
      onRemove={(id) => {
        const file = pendingFiles.current.find((entry) => entry.id === id)
        if (file) releasePending(file)
        replaceFiles(pendingFiles.current.filter((entry) => entry.id !== id))
      }} progress={progress} error={uploadError} onSend={() => { void sendFiles() }}
      onClose={() => { if (!lock.current) clearFiles() }} />
    <ConversationProfileModal open={profileOpen} account={account} conversation={conversation}
      avatarUrl={resource.data.detail.avatarUrl === undefined ? null : resolveAvatarUrl(resource.data.detail.avatarUrl)}
      onAccessRevoked={() => { setAccessRevoked(true); setProfileOpen(false) }} onClose={() => setProfileOpen(false)}
      onOpenSettings={() => { void navigate(conversationSettingsPath(channelId)) }} onLeft={() => { void navigate(ROUTES.app) }} />
    <CreatePollDialog open={pollComposerOpen} onClose={() => setPollComposerOpen(false)} onCreate={async (metadata, settings) => {
      const created = await polls.create(metadata, settings)
      if (!created.historySynced) toast.notify({ kind: 'error', message: t('polls.create.historySyncFailed') })
      return created
    }} />
    <ConfirmDialog open={deleting !== null} title={t('channelFeed.delete')} description={t('channelFeed.deleteHint')} confirmLabel={t('channelFeed.delete')} danger busy={busy}
      onClose={() => { if (!lock.current) setDeleting(null) }} onConfirm={() => { void mutate(async () => {
        if (!deleting) return
        await deleteChannelPost(account, deleting.id)
        useChannelPostsStore.getState().remove(account.id, channelId, deleting.id)
        if (editing?.id === deleting.id) { setEditing(null); setValue('') }
        setDeleting(null); resource.reload()
      }) }} />
  </div>
}
