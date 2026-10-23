import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'

export type SecurityEvent = {
  id: string; eventType: string; ipAddress: string | null
  userAgent: string | null; metadata: string | null; createdAt: number
}
export function listSecurityEvents(account: AccountAuth): Promise<SecurityEvent[]> {
  return callCoreApi<SecurityEvent[]>('listSecurityEvents', [{ query: { limit: 100 } }], { account })
}
