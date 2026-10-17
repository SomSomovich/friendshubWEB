import { ApiError } from './errors'

const ACCOUNT_WINDOW_MS = 60_000
const ACCOUNT_LIMIT = 10
const CONVERSATION_WINDOW_MS = 300_000
const CONVERSATION_LIMIT = 20

type WindowState = { timestamps: number[]; blockedUntil: number }

const accountWindows = new Map<string, WindowState>()
const conversationWindows = new Map<string, WindowState>()

/** Reserves one poll mutation against the documented local sliding-window limits. */
export async function runPollMutation<T>(
  accountId: string,
  conversationId: string,
  action: () => Promise<T>,
): Promise<T> {
  const now = Date.now()
  const account = getWindow(accountWindows, accountId)
  const conversation = getWindow(conversationWindows, conversationId)
  prune(account, now, ACCOUNT_WINDOW_MS)
  prune(conversation, now, CONVERSATION_WINDOW_MS)

  const retryAfter = Math.max(
    account.blockedUntil - now,
    conversation.blockedUntil - now,
    retryForWindow(account, now, ACCOUNT_WINDOW_MS, ACCOUNT_LIMIT),
    retryForWindow(conversation, now, CONVERSATION_WINDOW_MS, CONVERSATION_LIMIT),
  )
  if (retryAfter > 0) throw rateLimitError(Math.ceil(retryAfter / 1000))

  account.timestamps.push(now)
  conversation.timestamps.push(now)
  try {
    return await action()
  } catch (cause) {
    if (cause instanceof ApiError && cause.status === 429) {
      // Poll mutations are not retried by the HTTP layer. Keep this client's
      // next click behind the server's Retry-After, shared across poll cards.
      const waitMs = cause.retryAfterMs ?? (cause.retryAfterSeconds === null ? 0 : cause.retryAfterSeconds * 1000)
      if (waitMs > 0) {
        account.blockedUntil = Math.max(account.blockedUntil, Date.now() + waitMs)
        conversation.blockedUntil = Math.max(conversation.blockedUntil, Date.now() + waitMs)
      }
    }
    throw cause
  }
}

function getWindow(windows: Map<string, WindowState>, key: string): WindowState {
  let value = windows.get(key)
  if (value === undefined) {
    value = { timestamps: [], blockedUntil: 0 }
    windows.set(key, value)
  }
  return value
}

function prune(window: WindowState, now: number, duration: number): void {
  window.timestamps = window.timestamps.filter((timestamp) => timestamp > now - duration)
  if (window.blockedUntil <= now && window.timestamps.length === 0) window.blockedUntil = 0
}

function retryForWindow(window: WindowState, now: number, duration: number, limit: number): number {
  if (window.timestamps.length < limit) return 0
  const expiresAt = (window.timestamps[window.timestamps.length - limit] ?? now) + duration
  return Math.max(0, expiresAt - now)
}

function rateLimitError(seconds: number): ApiError {
  return new ApiError({
    status: 429,
    code: 'rate_limited',
    message: 'poll mutation is temporarily rate limited',
    details: null,
    retryAfterSeconds: seconds,
    retryAfterMs: seconds * 1000,
  })
}
