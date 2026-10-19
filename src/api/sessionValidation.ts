import type { AccountAuth } from './auth'
import { getMe } from './auth'
import { ApiError } from './errors'

/** These confirmation endpoints also use 401 for a wrong secret. Recheck /me
 * only for that status so a revoked bearer still reaches the shared expiry path. */
export async function recheckSessionAfterChallenge401(
  account: AccountAuth,
  error: unknown,
): Promise<void> {
  if (!(error instanceof ApiError) || error.status !== 401) return
  try {
    await getMe(account, { restCache: false })
  } catch {
    // Keep the original confirmation error. /me reports session expiry through
    // the shared 401 event, while transport failures do not replace the cause.
  }
}
