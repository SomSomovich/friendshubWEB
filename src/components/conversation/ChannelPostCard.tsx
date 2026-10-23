import { MessageSquare, Pencil, Pin, PinOff, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { addPostReaction, getChannelPost, listAllPostReactions, removePostReaction, type ChannelPost } from '../../api/channel_posts'
import { ApiError } from '../../api/errors'
import { useLongPress } from '../../hooks/useLongPress'
import { useAccountResource } from '../../hooks/useAccountResource'
import { useActionReporter } from '../../hooks/useActionReporter'
import type { Account } from '../../types'
import { REACTION_EMOJI, ownReaction, countReactions } from '../../utils/reactions'
import { ContextMenu } from '../ui/ContextMenu'
import type { DropdownItem } from '../ui/DropdownMenu'
import type { MenuReaction } from '../ui/MenuItems'
import { MessageReactions } from '../chat/MessageReactions'
import { ChannelAttachment } from './ChannelAttachment'

export type ChannelPostCardProps = {
  account: Account
  post: ChannelPost
  authorName: string
  canManage: boolean
  discussionEnabled: boolean
  onDiscussion: () => void
  onEdit: () => void
  onTogglePin: () => void
  onDelete: () => void
  onStaleAccess: () => void
}

/** A channel post is a message in a broadcast feed, with the chat's interaction model. */
export function ChannelPostCard({ account, post, authorName, canManage, discussionEnabled, onDiscussion, onEdit, onTogglePin, onDelete, onStaleAccess }: ChannelPostCardProps) {
  const { t, i18n } = useTranslation()
  const fail = useActionReporter('channel-reactions')
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null)
  const [busy, setBusy] = useState(false)
  const lock = useRef(false)
  const load = useCallback((current: Account) => listAllPostReactions(current, post.id), [post.id])
  const resource = useAccountResource(account, load, post.id, { cacheScope: 'channel-post-reactions' })
  const reactionRows = resource.data ?? []
  const current = ownReaction(reactionRows, account.id)
  const longPress = useLongPress((x, y) => setMenu({ x, y }))
  const postElement = useRef<HTMLElement | null>(null)
  const viewRequested = useRef(false)
  const viewInFlight = useRef(false)

  useEffect(() => {
    const element = postElement.current
    if (element === null) return
    let observer: IntersectionObserver | null = null
    let disposed = false
    let retryTimer: ReturnType<typeof setTimeout> | null = null
    let retryAttempt = 0
    const visibleInViewport = () => {
      const rect = element.getBoundingClientRect()
      return rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth
    }
    const requestView = () => {
      if (disposed || viewRequested.current || viewInFlight.current || document.visibilityState !== 'visible' || !visibleInViewport()) return
      if (retryTimer !== null) {
        clearTimeout(retryTimer)
        retryTimer = null
      }
      viewInFlight.current = true
      void getChannelPost(account, post.id)
        .then(() => {
          viewRequested.current = true
          retryAttempt = 0
        })
        .catch((cause: unknown) => {
          console.warn('[channel posts] could not register a post view', cause)
          const transient = cause instanceof ApiError
            ? cause.status === 0 || cause.status === 408 || cause.status === 429 || cause.status >= 500
            : false
          if (!transient || !navigator.onLine || disposed) return
          const backoff = [1_000, 3_000, 10_000, 30_000][Math.min(retryAttempt, 3)] ?? 30_000
          retryAttempt += 1
          const delay = Math.max(backoff, cause instanceof ApiError ? cause.retryAfterMs ?? 0 : 0)
          retryTimer = setTimeout(() => {
            retryTimer = null
            requestView()
          }, Math.min(delay, 2_147_483_647))
        })
        .finally(() => { viewInFlight.current = false })
    }
    if (typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) requestView()
      })
      observer.observe(element)
    } else {
      requestView()
    }
    document.addEventListener('visibilitychange', requestView)
    window.addEventListener('focus', requestView)
    window.addEventListener('online', requestView)
    return () => {
      disposed = true
      if (retryTimer !== null) clearTimeout(retryTimer)
      observer?.disconnect()
      document.removeEventListener('visibilitychange', requestView)
      window.removeEventListener('focus', requestView)
      window.removeEventListener('online', requestView)
    }
  }, [account, post.id])

  async function toggleReaction(emoji: string): Promise<void> {
    if (lock.current || resource.data === null) return
    lock.current = true
    setBusy(true)
    try {
      if (current === emoji) await removePostReaction(account, post.id)
      else await addPostReaction(account, post.id, emoji)
      resource.reload()
    } catch (cause) {
      if (cause instanceof ApiError && (cause.status === 403 || cause.status === 404)) onStaleAccess()
      fail(cause)
    }
    finally { lock.current = false; setBusy(false) }
  }

  const reactions = countReactions(reactionRows, account.id)
  const menuItems: DropdownItem[] = canManage
    ? [
        { id: 'pin', label: t(post.pinnedAt ? 'channelFeed.unpin' : 'channelFeed.pin'), icon: post.pinnedAt ? PinOff : Pin, disabled: busy, onSelect: onTogglePin },
        { id: 'edit', label: t('channelFeed.edit'), icon: Pencil, disabled: busy, onSelect: onEdit },
        { id: 'delete', label: t('channelFeed.delete'), icon: Trash2, danger: true, disabled: busy, onSelect: onDelete },
      ]
    : []
  const menuReactions: MenuReaction[] = REACTION_EMOJI.map((emoji) => ({
    emoji,
    label: t('chat.reactions.reactWith', { emoji }),
    active: current === emoji,
    disabled: busy || resource.data === null,
    onSelect: () => { void toggleReaction(emoji) },
  }))

  return (
    <article ref={postElement} id={`channel-post-${post.id}`} onContextMenu={(event) => { event.preventDefault(); setMenu({ x: event.clientX, y: event.clientY }) }} {...longPress}
      className="mx-auto flex w-full max-w-xl min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-bg-elevated shadow-sm">
      <div className="flex min-w-0 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-3 text-xs text-fg-muted">
          <span className="truncate">{authorName}</span>
          <time className="shrink-0 tabular-nums">{new Intl.DateTimeFormat(i18n.language, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(post.createdAt * 1000))}{post.editedAt ? ` · ${t('channelFeed.edited')}` : ''}</time>
        </div>
        <p className="whitespace-pre-wrap break-words text-sm leading-6 text-fg [overflow-wrap:anywhere]">{post.text}</p>
        {post.attachmentIds.length === 0 ? null : <div className="flex flex-col gap-2">{post.attachmentIds.map((id, index) => <ChannelAttachment key={id} account={account} attachmentId={id} index={index + 1} />)}</div>}
        <MessageReactions reactions={reactions} labelFor={(reaction) => t('chat.reactions.toggle', { emoji: reaction.emoji, n: reaction.count })} onToggle={(emoji) => { void toggleReaction(emoji) }} disabled={busy || resource.data === null} />
      </div>
      {discussionEnabled ? <button type="button" onClick={onDiscussion} className="flex min-h-10 items-center gap-2 border-t border-border px-4 py-2 text-left text-sm text-fg-muted transition-colors hover:bg-bg-hover hover:text-fg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent">
        <MessageSquare className="size-4 shrink-0" aria-hidden />
        <span className="min-w-0 flex-1 truncate">{t('channelFeed.discussion', { count: post.discussionCommentCount })}</span>
      </button> : null}
      <ContextMenu open={menu !== null} x={menu?.x ?? 0} y={menu?.y ?? 0} items={menuItems} reactions={menuReactions} onClose={() => setMenu(null)} />
    </article>
  )
}
