import { ApiError } from '../api/errors'
import { i18n } from '../i18n'
import { WsError } from '../ws/errors'

/**
 * An unknown thrown value as something a panel can show.
 *
 * The server's own message is preferred everywhere it exists — "not found" and
 * "connection refused" are different problems, and only the server knows which
 * one it is. This exists so that the conversion is written once rather than
 * spelled out as `cause instanceof Error ? cause.message : String(cause)` in
 * every catch block.
 */
export function describeCause(cause: unknown): string {
  if (cause instanceof ApiError) {
    if (cause.code === 'dm_restricted') return i18n.t('errors.dmRestricted')
    if (cause.status === 429) {
      return cause.retryAfterSeconds === null
        ? i18n.t('errors.rateLimitedUnknown')
        : i18n.t('errors.rateLimited', { seconds: cause.retryAfterSeconds })
    }
    if (cause.status === 409) return i18n.t('errors.operationRejected')
  }
  if (cause instanceof WsError && (cause.code === 'receipt_timeout' || cause.code === 'receipt_invalid')) {
    return i18n.t('errors.receiptMissing')
  }
  return cause instanceof Error ? cause.message : String(cause)
}
