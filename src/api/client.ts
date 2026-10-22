import type { Account } from '../types'
import { announceSessionExpired } from '../auth/sessionEvents'
import { asBinaryPayload } from '../utils/bytes'
import { readEnvVar } from '../utils/env'
import { camelizeKeys } from './case'
import { ApiError, readRetryAfterMs, toApiError } from './errors'
import {
  PROTOBUF_MEDIA_TYPE,
  decodeProtobufResponse,
  encodeProtobufRequest,
  protobufContextForRequest,
  type ProtobufRequestContext,
} from './protobuf'
import {
  clearRestCacheForSession,
  deleteRestCacheEntry,
  invalidateRestCacheForSession,
  makeRestCacheKey,
  notifyRestCacheUpdated,
  readRestCache,
  writeRestCache,
} from './restCache'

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
const REST_CACHE_FRESH_MS = 15_000
const inFlightRestRequests = new Map<string, Promise<unknown>>()
const restCacheGenerations = new Map<string, number>()

export type HttpMethod = 'GET' | 'HEAD' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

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
  /** Bypass the app's persistent GET cache for reads that verify authorization. */
  restCache?: boolean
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
   * `bytes` returns the raw body as a `Uint8Array` instead of decoding the
   * structured response — used for sealed attachment chunks and storage URLs.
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

  if (options.rawBody !== undefined && body !== undefined) {
    throw new ApiError({
      status: 400,
      code: 'invalid_request',
      message: 'rawBody and body cannot be used together',
      details: null,
    })
  }

  const protobufContext = protobufContextForRequest(method, url, API_BASE_URL)
  let payload: BodyInit | undefined
  if (protobufContext !== null) {
    headers.set('Accept', PROTOBUF_MEDIA_TYPE)
    switch (protobufContext.requestKind) {
      case 'protobuf':
        if (options.rawBody !== undefined) {
          throw new ApiError({
            status: 400,
            code: 'invalid_request',
            message: 'this REST endpoint requires a protobuf request body',
            details: protobufContext.route?.path ?? null,
          })
        }
        headers.set('Content-Type', PROTOBUF_MEDIA_TYPE)
        try {
          payload = asBinaryPayload(encodeProtobufRequest(protobufContext, body))
        } catch (cause) {
          throw new ApiError({
            status: 400,
            code: 'invalid_request',
            message: cause instanceof Error ? cause.message : 'request does not match its protobuf schema',
            details: protobufContext.route?.request ?? null,
            cause,
          })
        }
        break
      case 'raw':
        if (body !== undefined) {
          throw new ApiError({
            status: 400,
            code: 'invalid_request',
            message: 'this REST endpoint requires a raw upload body',
            details: protobufContext.route?.path ?? null,
          })
        }
        payload = toBodyInit(options.rawBody)
        break
      case 'none':
        if (body !== undefined || options.rawBody !== undefined) {
          throw new ApiError({
            status: 400,
            code: 'invalid_request',
            message: 'this REST endpoint does not accept a request body',
            details: protobufContext.route?.path ?? null,
          })
        }
        headers.delete('Content-Type')
        payload = undefined
        break
      case 'unknown':
        if (body !== undefined || options.rawBody !== undefined) {
          throw new ApiError({
            status: 400,
            code: 'invalid_request',
            message: 'no protobuf request schema is registered for this REST route',
            details: `${method} ${url}`,
          })
        }
        headers.delete('Content-Type')
        payload = undefined
        break
    }
  } else {
    payload = toBodyInit(options.rawBody)
    if (body !== undefined) {
      headers.set('Content-Type', 'application/json')
      payload = JSON.stringify(body)
    }
  }

  if (
    method === 'GET' &&
    options.restCache !== false &&
    options.responseType !== 'bytes' &&
    options.preserveWireKeys !== true
  ) {
    const cacheKey = await makeRestCacheKey(
      API_BASE_URL,
      url,
      token,
      deviceNumber,
      false,
    )
    if (cacheKey !== null) {
      const cached = await readRestCache<T>(cacheKey.key)
      if (cached !== null) {
        if (Date.now() - cached.cachedAt >= REST_CACHE_FRESH_MS) {
          void loadAndStoreRestResponse<T>(
            method,
            url,
            headers,
            payload,
            options,
            cacheKey,
            true,
            protobufContext,
          ).catch((cause: unknown) => {
            console.warn('[cache] a REST response could not be refreshed', cause)
          })
        }
        return cached.value
      }

      return loadAndStoreRestResponse<T>(
        method,
        url,
        headers,
        payload,
        options,
        cacheKey,
        false,
        protobufContext,
      )
    }
  }

  const result = await requestFromNetwork<T>(method, url, headers, payload, options, protobufContext)
  if (method !== 'GET' && token !== undefined) {
    const identity = cacheSessionIdentity(token, deviceNumber)
    restCacheGenerations.set(identity, (restCacheGenerations.get(identity) ?? 0) + 1)
    if (path === '/logout') {
      await clearRestCacheForSession(token, deviceNumber)
    } else {
      try {
        await invalidateRestCacheForSession(token, deviceNumber)
      } catch (cause) {
        console.warn('[cache] a session cache could not be marked stale; clearing it instead', cause)
        await clearRestCacheForSession(token, deviceNumber)
      }
    }
  }
  return result
}

function loadAndStoreRestResponse<T>(
  method: HttpMethod,
  url: string,
  headers: Headers,
  payload: BodyInit | undefined,
  options: RequestOptions,
  cacheKey: NonNullable<Awaited<ReturnType<typeof makeRestCacheKey>>>,
  notifyOnUpdate: boolean,
  protobufContext: ProtobufRequestContext | null,
): Promise<T> {
  const existing = inFlightRestRequests.get(cacheKey.key)
  if (existing !== undefined) return existing as Promise<T>

  const identity = cacheSessionIdentity(cacheKey.sessionToken, options.deviceNumber ?? options.account?.deviceNumber)
  const generation = restCacheGenerations.get(identity) ?? 0
  const networkOptions = notifyOnUpdate ? withoutRequestSignal(options) : options
  const pending = requestFromNetwork<T>(method, url, headers, payload, networkOptions, protobufContext)
    .then(async (value) => {
      if ((restCacheGenerations.get(identity) ?? 0) === generation) {
        try {
          await writeRestCache(cacheKey, value)
        } catch (cause) {
          console.warn('[cache] a REST response could not be saved', cause)
        }
      }
      if (notifyOnUpdate) notifyRestCacheUpdated(cacheKey.sessionToken)
      return value
    })
    .catch(async (cause: unknown) => {
      if (cause instanceof ApiError) {
        if (cause.status === 401 && cacheKey.sessionToken !== undefined) {
          restCacheGenerations.set(identity, (restCacheGenerations.get(identity) ?? 0) + 1)
          await clearRestCacheForSession(
            cacheKey.sessionToken,
            options.deviceNumber ?? options.account?.deviceNumber,
          )
        } else if (cause.status === 403 || cause.status === 404) {
          await deleteRestCacheEntry(cacheKey.key)
        }
        if (notifyOnUpdate) notifyRestCacheUpdated(cacheKey.sessionToken)
      }
      throw cause
    })
    .finally(() => {
      if (inFlightRestRequests.get(cacheKey.key) === pending) {
        inFlightRestRequests.delete(cacheKey.key)
      }
    })

  inFlightRestRequests.set(cacheKey.key, pending)
  return pending
}

function cacheSessionIdentity(sessionToken: string | undefined, deviceNumber: number | undefined): string {
  return sessionToken === undefined ? 'public' : `${sessionToken}\n${deviceNumber ?? ''}`
}

function withoutRequestSignal(options: RequestOptions): RequestOptions {
  const backgroundOptions = { ...options }
  delete backgroundOptions.signal
  return backgroundOptions
}

async function requestFromNetwork<T>(
  method: HttpMethod,
  url: string,
  headers: Headers,
  payload: BodyInit | undefined,
  options: RequestOptions,
  protobufContext: ProtobufRequestContext | null,
): Promise<T> {

  let attempt = 0
  for (;;) {
    const pending = await send(method, url, headers, payload, options.signal, options.cache, options.timeoutMs)

    try {
      const response = pending.response
      const waitMs = response.status === 429 ? readRetryAfterMs(response) : null
      if (waitMs !== null && attempt === 0 && options.retryOnRateLimit !== false) {
        // The retry delay is not part of the attempt's response timeout.
        pending.clearTimeout()
        console.warn(`[api] rate limited on ${method} ${url}; retrying once in ${waitMs} ms`)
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
        throw await toApiError(response, protobufContext, API_BASE_URL, url)
      }

      return await readBody<T>(response, options, protobufContext)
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
async function readBody<T>(
  response: Response,
  options: RequestOptions,
  protobufContext: ProtobufRequestContext | null,
): Promise<T> {
  if (protobufContext !== null) {
    let bytes: Uint8Array
    try {
      if (options.responseType === 'bytes') {
        return new Uint8Array(await response.arrayBuffer()) as T
      }
      bytes = new Uint8Array(await response.arrayBuffer())
    } catch (error) {
      throw new ApiError({
        status: 0,
        code: 'network',
        message: 'the protobuf response body could not be read',
        details: null,
        cause: error,
      })
    }

    try {
      return decodeProtobufResponse(
        protobufContext,
        bytes,
        options.preserveWireKeys === true,
      ) as T
    } catch (error) {
      throw new ApiError({
        status: response.status,
        code: 'invalid_payload',
        message: 'response body does not match its protobuf schema',
        details: protobufContext.responseType,
        cause: error,
      })
    }
  }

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
  if (path === '/health' && (options.baseUrl === undefined || options.baseUrl === API_BASE_URL)) {
    return `${apiOrigin(base)}/health`
  }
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
