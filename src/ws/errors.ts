/**
 * Failures of the WebSocket layer. Kept in one type, like `ApiError` on the HTTP
 * side, so callers branch on `code` instead of matching message text.
 */

export type WsErrorCode =
  /** Used before `connect()` succeeded, or after `close()`/a fatal error. */
  | 'not_connected'
  | 'payload_too_large'
  | 'bad_request'
  | 'flood'
  /** No `ServerHello` within the handshake deadline. */
  | 'handshake_timeout'
  /** The socket closed while a handshake or a send was in flight. */
  | 'closed'
  /** A ping got no matching pong within its deadline. */
  | 'ping_timeout'
  /** The server rejected the connection permanently (see the `fatal` event). */
  | 'fatal'
  /** An envelope upload was written to the socket but no server receipt arrived. */
  | 'receipt_timeout'
  /** A receipt omitted or invalidated the primary envelope's server timestamp. */
  | 'receipt_invalid'

export type WsErrorOptions = {
  code: WsErrorCode
  cause?: unknown
}

export class WsError extends Error {
  readonly code: WsErrorCode

  constructor(message: string, options: WsErrorOptions) {
    super(message, { cause: options.cause })
    this.name = 'WsError'
    this.code = options.code
  }
}
