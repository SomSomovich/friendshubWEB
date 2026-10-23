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
