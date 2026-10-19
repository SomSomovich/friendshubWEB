import type { HistoryCursor } from '../api/pagination'
import { Bot, Send } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'
import { useStore } from 'zustand'
import { getBotInfo, listBotMessages, sendBotMessage, type BotMessage } from '../api/bots'
import { subscribeRestCacheUpdates } from '../api/restCache'
import { ScreenHeader } from '../components/layout/ScreenHeader'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { PanelError } from '../components/settings/PanelError'
import { describeCause } from '../utils/errors'
import { PanelSkeleton } from '../components/settings/PanelSkeleton'
import { useActionReporter } from '../hooks/useActionReporter'
import { useActiveAccount } from '../hooks/useActiveAccount'
import { ROUTES } from '../router/paths'
import { requireAccountStore } from '../state/accountRegistry'
import type { Account } from '../types'
import { formatMessageTime } from '../utils/chatTime'
import { cn } from '../utils/cn'

/**
 * A thread with a bot.
 *
 * Not a conversation and not written like one: there are no envelopes, no
 * members and no sender devices, so none of the chat machinery applies. The
 * history comes from an endpoint of its own and a reply arrives as its own
 * server frame — see `src/api/bots.ts`.
 */
export function BotChatScreen() {
  const { id } = useParams<{ id: string }>()
  const account = useActiveAccount()

  if (id === undefined || account === null) {
    return null
  }
  return <BotThread key={`${account.id}:${id}`} account={account} botId={id} />
}

function BotThread({ account, botId }: { account: Account; botId: string }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const fail = useActionReporter('bots')
  const store = requireAccountStore(account.id)

  const messages = useStore(store, (state) => state.botThreads[botId] ?? EMPTY_THREAD)
  const [handle, setHandle] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [value, setValue] = useState('')
  const valueRef = useRef(value)
  const draftRevisionRef = useRef(0)
  const [sending, setSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const olderScroll = useRef<{ height: number; top: number } | null>(null)
  const [cursor, setCursor] = useState<HistoryCursor | null>(null)
  const [hasOlder, setHasOlder] = useState(false)
  const [loadingOlder, setLoadingOlder] = useState(false)
  const loadingOlderRef = useRef(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [revision, setRevision] = useState(0)

  useEffect(() => subscribeRestCacheUpdates(account.sessionToken, () => {
    setRevision((value) => value + 1)
  }), [account.sessionToken])

  useEffect(() => {
    let cancelled = false

    void (async () => {
      try {
        const [info, history] = await Promise.all([
          getBotInfo(account, botId),
          listBotMessages(account, botId, { limit: 200 }),
        ])
        if (cancelled) {
          return
        }
        setHandle(info.handle)
        const last = history.at(-1)
        setCursor(last ? { before: last.createdAt, beforeId: last.id } : null)
        setHasOlder(history.length >= 200)
        setLoadError(null)
        store.getState().actions.setBotThread(botId, history)
      } catch (error) {
        if (!cancelled) {
          fail(error)
          setLoadError(describeCause(error))
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    })()

    return () => {
      cancelled = true
    }
  }, [account, botId, store, fail, revision])

  // A bot answers when it answers; the thread follows the newest message rather
  // than making the reader scroll for it.
  useEffect(() => {
    if (olderScroll.current === null && !loadingOlderRef.current) bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [messages.length])

  useLayoutEffect(() => {
    const saved = olderScroll.current
    const viewport = viewportRef.current
    if (saved !== null && viewport !== null && !loadingOlder) {
      viewport.scrollTop = saved.top + viewport.scrollHeight - saved.height
      olderScroll.current = null
    }
  }, [messages.length, loadingOlder])

  async function loadOlder(): Promise<void> {
    if (loadingOlderRef.current || cursor === null || !hasOlder) return
    loadingOlderRef.current = true
    setLoadingOlder(true)
    const viewport = viewportRef.current
    if (viewport !== null) olderScroll.current = { height: viewport.scrollHeight, top: viewport.scrollTop }
    try {
      const history = await listBotMessages(account, botId, { ...cursor, limit: 200 })
      store.getState().actions.setBotThread(botId, history)
      const last = history.at(-1)
      setCursor(last ? { before: last.createdAt, beforeId: last.id } : null)
      setHasOlder(history.length >= 200)
    } catch (cause) { fail(cause) }
    finally { loadingOlderRef.current = false; setLoadingOlder(false) }
  }

  async function submit(): Promise<void> {
    const text = value.trim()
    if ([...text].length === 0 || [...text].length > 4096 || sending) {
      return
    }

    setSending(true)
    const submittedValue = value
    const submittedRevision = draftRevisionRef.current
    try {
      const sent = await sendBotMessage(account, botId, { text })
      store.getState().actions.appendBotMessage(botId, sent)
      if (draftRevisionRef.current === submittedRevision && valueRef.current === submittedValue) {
        valueRef.current = ''
        setValue('')
      }
    } catch (error) {
      fail(error)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-bg text-fg">
      <ScreenHeader
        title={handle === null ? t('bots.title') : `@${handle}`}
        subtitle={t('bots.subtitle')}
        onBack={() => {
          void navigate(ROUTES.app)
        }}
        backMode="always"
      />

      <div ref={viewportRef} className="min-h-0 flex-1 overflow-y-auto p-3">
        {loading ? (
          <PanelSkeleton rows={4} />
        ) : loadError !== null ? (
          <PanelError message={loadError} onRetry={() => { setLoading(true); setRevision((current) => current + 1) }} />
        ) : messages.length === 0 ? (
          <EmptyState icon={Bot} title={t('bots.empty')} description={t('bots.emptyHint')} />
        ) : (
          <ol className="mx-auto flex w-full max-w-xl flex-col gap-1.5">
            {hasOlder ? <li className="self-center"><Button variant="secondary" size="sm" loading={loadingOlder} onClick={() => { void loadOlder() }}>{t('bots.older')}</Button></li> : null}
            {messages.map((message) => (
              <BotBubble key={message.id} message={message} botHandle={handle} />
            ))}
          </ol>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="flex shrink-0 items-end gap-2 border-t border-border bg-bg-elevated p-2">
        <textarea
          rows={1}
          maxLength={4096}
          value={value}
          disabled={loading}
          onChange={(event) => {
            draftRevisionRef.current += 1
            valueRef.current = event.target.value
            setValue(event.target.value)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault()
              void submit()
            }
          }}
          placeholder={t('bots.placeholder')}
          aria-label={t('bots.placeholder')}
          className="max-h-32 min-h-10 min-w-0 flex-1 resize-none overflow-y-auto rounded-xl border border-border bg-bg px-3 py-2 text-sm leading-5 text-fg placeholder:text-fg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
        />
        <Button
          aria-label={t('chat.send')}
          loading={sending}
          disabled={value.trim().length === 0 || [...value.trim()].length > 4096 || loading}
          onClick={() => {
            void submit()
          }}
        >
          <Send className="size-5" aria-hidden />
        </Button>
      </div>
    </div>
  )
}

/** Shared so an absent thread does not allocate a new array on every render. */
const EMPTY_THREAD: BotMessage[] = []

function BotBubble({ message, botHandle }: { message: BotMessage; botHandle: string | null }) {
  const { t } = useTranslation()
  const fromBot = message.direction === 'from_bot'
  const keyboard = message.isDeleted ? null : parseInlineKeyboard(message.replyMarkup)

  return (
    <li className={cn('flex', fromBot ? 'justify-start' : 'justify-end')}>
      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-3 py-2 text-sm text-fg sm:max-w-[70%]',
          fromBot ? 'bg-bg-elevated' : 'bg-accent/20 ring-1 ring-accent/30',
        )}
      >
        {fromBot && botHandle !== null ? (
          <p className="mb-0.5 text-xs font-semibold text-accent">@{botHandle}</p>
        ) : null}
        {message.isDeleted ? (
          <p className="text-pretty whitespace-pre-wrap break-words italic text-fg-muted">{t('bots.deleted')}</p>
        ) : (
          <p className="text-pretty whitespace-pre-wrap break-words">{message.text}</p>
        )}
        {keyboard === null ? null : (
          <div className="mt-2 flex flex-col gap-1" role="group" aria-label={t('bots.keyboardLabel')}>
            {keyboard.map((row, rowIndex) => (
              <div key={rowIndex} className="flex flex-wrap gap-1">
                {row.map((label, buttonIndex) => (
                  <span key={`${rowIndex}:${buttonIndex}`} className="rounded-lg border border-border bg-bg-hover px-2 py-1.5 text-xs text-fg">
                    {label}
                  </span>
                ))}
              </div>
            ))}
          </div>
        )}
        <p className="mt-1 text-right text-[11px] leading-none text-fg-muted tabular-nums">
          {formatMessageTime(message.createdAt)}
        </p>
      </div>
    </li>
  )
}

function parseInlineKeyboard(raw: string | null): string[][] | null {
  if (raw === null) return null
  try {
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null || !('inline_keyboard' in parsed)) return null
    const keyboard = (parsed as { inline_keyboard?: unknown }).inline_keyboard
    if (!Array.isArray(keyboard)) return null
    const rows: string[][] = []
    for (const row of keyboard) {
      if (!Array.isArray(row)) return null
      const labels: string[] = []
      for (const button of row) {
        if (typeof button !== 'object' || button === null || !('text' in button)) return null
        const label = (button as { text?: unknown }).text
        if (typeof label !== 'string') return null
        labels.push(label)
      }
      rows.push(labels)
    }
    return rows.length > 0 ? rows : null
  } catch {
    return null
  }
}
