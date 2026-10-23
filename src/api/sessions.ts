import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'

export type SessionInfo = {
  id: string
  ipAddress: string
  userAgent: string
  createdAt: number
  expiresAt: number
  revokedAt: number | null
  isCurrent: boolean
}

export function listSessions(account: AccountAuth): Promise<SessionInfo[]> {
  return callCoreApi<SessionInfo[]>('listSessions', [], { account })
}

export function revokeSession(account: AccountAuth, sessionId: string): Promise<void> {
  return callCoreApi<void>('revokeSession', [{ sessionId }], { account })
}

/** Revokes every session including the current one. */
export function revokeAllSessions(account: AccountAuth): Promise<number> {
  return callCoreApi<number>('revokeAllSessions', [], { account })
}
