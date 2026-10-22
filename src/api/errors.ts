import {
  PROTOBUF_MEDIA_TYPE,
  decodeProtobufError,
  decodeProtobufResponse,
  type ProtobufRequestContext,
} from './protobuf'

/**
 * Every failure of an API call — HTTP status, transport failure or timeout —
 * surfaces as `ApiError`, so callers have one thing to catch.
 */

export type ApiErrorOptions = {
  /** HTTP status; `0` means the request never got a response. */
  status: number
  /** The server's `error` code, or a client-side code like `timeout`. */
  code: string
  message: string
  /** The server's `details` object, verbatim (snake_case, untyped). */
  details: unknown
  /** Seconds until the server accepts another request after HTTP 429. */
  retryAfterSeconds?: number | null
  /** Milliseconds until the server accepts another request after HTTP 429. */
  retryAfterMs?: number | null
  cause?: unknown
}

export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly details: unknown
  readonly retryAfterSeconds: number | null
  readonly retryAfterMs: number | null

  constructor(options: ApiErrorOptions) {
    super(options.message, { cause: options.cause })
    this.name = 'ApiError'
    this.status = options.status
    this.code = options.code
    this.details = options.details
    this.retryAfterSeconds = options.retryAfterSeconds ?? null
    this.retryAfterMs = options.retryAfterMs ?? null
  }

  /** True when the request never reached a responding server. */
  get isTransportFailure(): boolean {
    return this.status === 0
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * Reads the documented error body — `{ error, message, details }` — falling back
 * to the status line when the response is not JSON (a proxy or gateway error
 * page, for instance).
 */
export async function toApiError(
  response: Response,
  protobufContext: ProtobufRequestContext | null = null,
  apiBaseUrl?: string,
  requestUrl?: string,
): Promise<ApiError> {
  let bytes: Uint8Array
  try {
    bytes = new Uint8Array(await response.arrayBuffer())
  } catch (error) {
    throw new ApiError({
      status: 0,
      code: 'network',
      message: 'the error response body could not be read',
      details: null,
      cause: error,
    })
  }

  let code = 'http_error'
  let message = response.statusText.length > 0 ? response.statusText : `HTTP ${response.status}`
  let details: unknown = null

  if (bytes.byteLength > 0) {
    const contentType = response.headers.get('content-type')?.split(';', 1)[0]?.trim().toLowerCase()
    if (
      contentType === PROTOBUF_MEDIA_TYPE &&
      response.url.length > 0 &&
      apiBaseUrl !== undefined &&
      requestUrl !== undefined &&
      isFirstPartyApiUrl(response.url, requestUrl, apiBaseUrl)
    ) {
      try {
        const parsed = protobufContext?.responseType === 'HealthResponse'
          ? decodeProtobufResponse(protobufContext, bytes)
          : decodeProtobufError(bytes)
        if (isRecord(parsed)) {
          if (typeof parsed['error'] === 'string') code = parsed['error']
          if (typeof parsed['message'] === 'string') message = parsed['message']
          details = parsed['details'] ?? (parsed['error'] === undefined ? parsed : null)
        }
      } catch {
        details = 'protobuf error response could not be decoded'
      }
    } else {
      const text = new TextDecoder().decode(bytes)
      try {
        const parsed: unknown = JSON.parse(text)
        if (isRecord(parsed)) {
          if (typeof parsed['error'] === 'string') {
            code = parsed['error']
          }
          if (typeof parsed['message'] === 'string') {
            message = parsed['message']
          }
          if (parsed['details'] !== undefined) {
            details = parsed['details']
          }
        }
      } catch {
        // Not JSON: keep the status text, but keep the body as the detail so the
        // caller can still see what the server said.
        details = text.slice(0, 500)
      }
    }
  }

  const retryAfterMs = readRetryAfterMs(response)
  return new ApiError({
    status: response.status,
    code,
    message,
    details,
    retryAfterSeconds: retryAfterMs === null ? null : Math.ceil(retryAfterMs / 1000),
    retryAfterMs,
  })
}

function isFirstPartyApiUrl(responseUrl: string, requestUrl: string, apiBaseUrl: string): boolean {
  try {
    const base = new URL(apiBaseUrl, 'https://friendshub.invalid')
    const requestBase = typeof location === 'undefined' ? base.href : location.href
    const request = new URL(requestUrl, requestBase)
    const target = new URL(responseUrl)
    if (target.origin !== request.origin || target.pathname !== request.pathname) return false
    if (target.pathname === '/health') return true
    const prefix = base.pathname.replace(/\/+$/u, '')
    return prefix.length > 0 && target.pathname.startsWith(`${prefix}/`)
  } catch {
    return false
  }
}

export function readRetryAfterMs(response: Response): number | null {
  const value = response.headers.get('retry-after')?.trim()
  if (value === null) return null
  if (value === undefined || value.length === 0) return null
  const seconds = Number(value)
  if (Number.isFinite(seconds) && seconds >= 0) return Math.ceil(seconds * 1000)
  const date = Date.parse(value)
  return Number.isFinite(date) ? Math.max(0, date - Date.now()) : null
}
