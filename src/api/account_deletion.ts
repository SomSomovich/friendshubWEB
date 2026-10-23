import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'
import { recheckSessionAfterChallenge401 } from './sessionValidation'

/**
 * Deletion is deliberately a two-phase flow: initiating only schedules it, and
 * confirming opens a five-minute window that begins five minutes after the
 * request, so an accidental tap has time to be undone.
 */

export type DeletionInitiation = {
  confirmAfter: number
  confirmUntil: number
  confirmAfterSeconds: number
  confirmWindowSeconds: number
}

export type DeletionStatus = {
  pending: boolean
  accountId: string | null
  initiatedAt: number | null
  confirmAfter: number | null
  confirmUntil: number | null
}

export function initiateAccountDeletion(account: AccountAuth): Promise<DeletionInitiation> {
  return callCoreApi<DeletionInitiation>('initiateAccountDeletion', [], { account })
}

/** `code` is required when 2FA is enabled. */
export function confirmAccountDeletion(
  account: AccountAuth,
  input: { password: string; code: string | null },
): Promise<void> {
  return callCoreApi<void>(
    'confirmAccountDeletion',
    [{ password: input.password, code: input.code }],
    { account, sessionExpiryOn401: false },
  ).catch(async (error: unknown) => {
    await recheckSessionAfterChallenge401(account, error)
    throw error
  })
}

export function cancelAccountDeletion(account: AccountAuth): Promise<void> {
  return callCoreApi<void>('cancelAccountDeletion', [], { account })
}

export function getAccountDeletionStatus(account: AccountAuth): Promise<DeletionStatus> {
  return callCoreApi<DeletionStatus>('getAccountDeletionStatus', [], { account })
}
