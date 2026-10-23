import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'

export type ScheduledEnvelope = {
  envelopeId: string
  conversationId: string | null
  recipientAccountId: string
  recipientDeviceNumber: number
  envelopeType: number
  clientTimestamp: number
  sendAt: number
}

export function listScheduled(account: AccountAuth): Promise<ScheduledEnvelope[]> {
  // This list is authoritative for deciding whether a due envelope was sent;
  // stale data could incorrectly change a message to "unconfirmed".
  return callCoreApi<ScheduledEnvelope[]>('listScheduled', [], { account })
}

export function cancelScheduled(account: AccountAuth, envelopeId: string): Promise<void> {
  return callCoreApi<void>('cancelScheduled', [{ envelopeId }], { account })
}
