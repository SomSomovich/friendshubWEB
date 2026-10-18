import type { Account } from '../types'
import { announceSessionExpired } from '../auth/sessionEvents'
import { asBinaryPayload } from '../utils/bytes'
import { readEnvVar } from '../utils/env'
import { camelizeKeys } from './case'
import { ApiError, readRetryAfterMs, toApiError } from './errors'

/**
 * The one place that talks HTTP. Resource modules (`src/api/*.ts`) are thin
 * wrappers over `request`, so auth headers, timeouts, rate-limit handling and
 * key casing are decided here once.
 */

/** Overridable with `VITE_API_BASE` in the browser and in Node alike. */
export const API_BASE_URL = readEnvVar(
  'VITE_API_BASE',
  'https://api-fh.somuch-system.ru/api/v1',
)

/**
 * `/health` is mounted at the root, not under `/api/v1`. A relative
 * `VITE_API_BASE` (the dev proxy) yields a relative URL, which the browser
 * resolves against the page origin.
 */
export const API_HEALTH_URL = `${apiOrigin(API_BASE_URL)}/health`

/** Matches the native client's `transport/http.rs`. */
const REQUEST_TIMEOUT_MS = 30_000
const MAX_TIMER_DELAY_MS = 2_147_483_647

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export type RequestOptions = {
  /** Session token, sent as `Authorization: Bearer <token>`. */
  token?: string
  /** Value for `X-Device-Number`; the server requires it to match the session. */
  deviceNumber?: number
  /**
   * Shorthand for a token plus its device number. `POST /login` for an account
   * with no devices yet has no device number, which is why the two are separate
   * fields rather than one required pair.
   */
  account?: Pick<Account, 'sessionToken' | 'deviceNumber'>
  /** Query parameters; `null` and `undefined` values are dropped. */
  query?: Record<string, string | number | boolean | null | undefined>
  /** Overrides the base URL, e.g. for root-mounted endpoints like `/health`. */
  baseUrl?: string
  /** Fetch cache mode; private conversation avatars use `no-store`. */
  cache?: RequestCache
  /** Overrides the standard HTTP timeout for endpoints that intentionally long-poll. */
  timeoutMs?: number
  /** Opt out of the shared one-time 429 retry for quota-limited mutations. */
  retryOnRateLimit?: boolean
  /** Set false when this endpoint also uses 401 for a rejected confirmation secret. */
  sessionExpiryOn401?: boolean
  /** Additional headers, e.g. a content type for a raw upload. */
  headers?: Record<string, string>
  /**
   * Raw request body (uploads); mutually exclusive with `body`. Bytes are
   * accepted directly so callers do not have to wrap them in a `Blob`.
   */
  rawBody?: BodyInit | Uint8Array
  /**
   * Skips the snake_case → camelCase conversion of the response. Needed only
   * for payloads handed verbatim to another component: the prekey bundle is
   * parsed by the WASM module, which expects the wire field names.
   */
  preserveWireKeys?: boolean
  /**
   * `bytes` returns the raw body as a `Uint8Array` instead of parsing JSON —
   * used for sealed attachment chunks, which are binary and not JSON at all.
   */
  responseType?: 'json' | 'bytes'
  signal?: AbortSignal
}

export async function request<T>(
  method: HttpMethod,
  path: string,
  body?: unknown,
  options: RequestOptions = {},
): Promise<T> {
  const url = buildUrl(path, options)
  const headers = new Headers(options.headers)

  const token = options.token ?? options.account?.sessionToken
  if (token !== undefined) {
    headers.set('Authorization', `Bearer ${token}`)
  }
  const deviceNumber = options.deviceNumber ?? options.account?.deviceNumber
  if (deviceNumber !== undefined) {
    headers.set('X-Device-Number', String(deviceNumber))
  }

  let payload = toBodyInit(options.rawBody)
  if (body !== undefined) {
    headers.set('Content-Type', 'application/json')
    payload = JSON.stringify(body)
  }

  let attempt = 0
  for (;;) {
    const pending = await send(method, url, headers, payload, options.signal, options.cache, options.timeoutMs)

    try {
      const response = pending.response
      const waitMs = response.status === 429 ? readRetryAfterMs(response) : null
      if (waitMs !== null && attempt === 0 && options.retryOnRateLimit !== false) {
        // The retry delay is not part of the attempt's response timeout.
        pending.clearTimeout()
        console.warn(`[api] rate limited on ${method} ${path}; retrying once in ${waitMs} ms`)
        await delay(waitMs)
        attempt += 1
        continue
      }

      if (!response.ok) {
        if (response.status === 401 && options.sessionExpiryOn401 !== false) {
          // A session can be revoked from another device, and REST is often the
          // first to notice — the socket may not be open, or may not have been
          // told. The event carries the token so the handler can find the account
          // without this module knowing anything about accounts.
          announceSessionExpired(options.token ?? options.account?.sessionToken ?? null)
        }
        throw await toApiError(response)
      }

      return await readBody<T>(response, options)
    } catch (error) {
      if (pending.timeoutController.signal.aborted) {
        throw new ApiError({
          status: 0,
          code: 'timeout',
          message: `${method} ${url} timed out after ${pending.requestTimeoutMs} ms`,
          details: null,
          cause: error,
        })
      }
      throw error
    } finally {
      pending.clearTimeout()
    }
  }
}

export function get<T>(path: string, options?: RequestOptions): Promise<T> {
  return request<T>('GET', path, undefined, options)
}

export function post<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
  return request<T>('POST', path, body, options)
}

export function put<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
  return request<T>('PUT', path, body, options)
}

export function patch<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
  return request<T>('PATCH', path, body, options)
}

export function del<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
  return request<T>('DELETE', path, body, options)
}

type PendingResponse = {
  response: Response
  timeoutController: AbortController
  requestTimeoutMs: number
  clearTimeout: () => void
}

async function send(
  method: HttpMethod,
  url: string,
  headers: Headers,
  body: BodyInit | undefined,
  externalSignal: AbortSignal | undefined,
  cache: RequestCache | undefined,
  timeoutMs: number | undefined,
): Promise<PendingResponse> {
  const timeoutController = new AbortController()
  const requestTimeoutMs = timeoutMs ?? REQUEST_TIMEOUT_MS
  const timer = setTimeout(() => {
    timeoutController.abort(new Error('request timed out'))
  }, requestTimeoutMs)

  const signal =
    externalSignal === undefined
      ? timeoutController.signal
      : AbortSignal.any([timeoutController.signal, externalSignal])

  let timerCleared = false
  const clearRequestTimer = (): void => {
    if (timerCleared) return
    timerCleared = true
    clearTimeout(timer)
  }

  try {
    const response = await fetch(url, { method, headers, body, signal, ...(cache === undefined ? {} : { cache }) })
    return { response, timeoutController, requestTimeoutMs, clearTimeout: clearRequestTimer }
  } catch (error) {
    clearRequestTimer()
    const timedOut = timeoutController.signal.aborted
    throw new ApiError({
      status: 0,
      code: timedOut ? 'timeout' : 'network',
      message: timedOut
        ? `${method} ${url} timed out after ${requestTimeoutMs} ms`
        : `${method} ${url} failed: ${describeError(error)}`,
      details: null,
      cause: error,
    })
  }
}

/**
 * Reads the body, as one of the two things `ApiError` promises to be.
 *
 * A connection can also die *while the body is arriving* — the status line and
 * the headers have already been received, so `fetch` resolved — and that failure
 * surfaces here rather than from `send`. Left alone it escapes as a raw
 * `TypeError`, outside the one error type every caller catches: no retry, no
 * message, and an unhandled rejection in its place. Reported with a status of 0,
 * which is what "the exchange never completed" means to every caller.
 */
async function readBody<T>(response: Response, options: RequestOptions): Promise<T> {
  let text: string
  try {
    if (options.responseType === 'bytes') {
      return new Uint8Array(await response.arrayBuffer()) as T
    }
    text = await response.text()
  } catch (error) {
    throw new ApiError({
      status: 0,
      code: 'network',
      message: 'the response body could not be read',
      details: null,
      cause: error,
    })
  }

  if (text.length === 0) {
    // 204s and empty bodies are the norm for mutations; callers that need a
    // value always hit an endpoint that returns one.
    return undefined as T
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch (error) {
    throw new ApiError({
      status: response.status,
      code: 'invalid_payload',
      message: 'response body is not JSON',
      details: text.slice(0, 500),
      cause: error,
    })
  }

  return (options.preserveWireKeys === true ? parsed : camelizeKeys(parsed)) as T
}

function buildUrl(path: string, options: RequestOptions): string {
  const base = options.baseUrl ?? API_BASE_URL
  const url = /^https?:\/\//i.test(path)
    ? path
    : `${base.replace(/\/+$/, '')}${path.startsWith('/') ? path : `/${path}`}`

  const query = options.query
  if (query === undefined) {
    return url
  }

  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value === null || value === undefined) {
      continue
    }
    params.set(key, String(value))
  }

  const queryString = params.toString()
  return queryString.length === 0 ? url : `${url}?${queryString}`
}

function apiOrigin(base: string): string {
  return /^https?:\/\//i.test(base) ? new URL(base).origin : ''
}

function toBodyInit(body: BodyInit | Uint8Array | undefined): BodyInit | undefined {
  return body instanceof Uint8Array ? asBinaryPayload(body) : body
}

async function delay(ms: number): Promise<void> {
  let remaining = ms
  while (remaining > 0) {
    const interval = Math.min(remaining, MAX_TIMER_DELAY_MS)
    await new Promise<void>((resolve) => setTimeout(resolve, interval))
    remaining -= interval
  }
}

function describeError(error: unknown): string {
  if (error instanceof Error) {
    return error.message
  }
  return String(error)
}
