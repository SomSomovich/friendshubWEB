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
export async function toApiError(response: Response): Promise<ApiError> {
  let text: string
  try {
    text = await response.text()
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

  if (text.length > 0) {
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

export function readRetryAfterMs(response: Response): number | null {
  const value = response.headers.get('retry-after')?.trim()
  if (value === null) return null
  if (value === undefined || value.length === 0) return null
  const seconds = Number(value)
  if (Number.isFinite(seconds) && seconds >= 0) return Math.ceil(seconds * 1000)
  const date = Date.parse(value)
  return Number.isFinite(date) ? Math.max(0, date - Date.now()) : null
}
