import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'
import { recheckSessionAfterChallenge401 } from './sessionValidation'

export type TotpEnrollment = {
  secretBase32: string
  otpauthUri: string
}

export type TotpVerification = {
  /** Shown exactly once, by design. */
  backupCodes: string[]
}

/** Fails with `conflict` when 2FA is already enabled. */
export function enrollTotp(account: AccountAuth): Promise<TotpEnrollment> {
  return callCoreApi<TotpEnrollment>('enrollTotp', [], { account })
}

export function verifyTotpEnrollment(
  account: AccountAuth,
  code: string,
): Promise<TotpVerification> {
  return callCoreApi<TotpVerification>(
    'verifyTotpEnrollment',
    [{ code }],
    { account, sessionExpiryOn401: false },
  ).catch(async (error: unknown) => {
    await recheckSessionAfterChallenge401(account, error)
    throw error
  })
}

/** Requires the account password and a current code; rate limited per IP. */
export function disableTotp(
  account: AccountAuth,
  input: { password: string; code: string },
): Promise<void> {
  return callCoreApi<void>(
    'disableTotp',
    [{ password: input.password, code: input.code }],
    { account, sessionExpiryOn401: false },
  ).catch(async (error: unknown) => {
    await recheckSessionAfterChallenge401(account, error)
    throw error
  })
}
