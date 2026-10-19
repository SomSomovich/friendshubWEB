import type { AccountAuth } from './auth'
import { del, get } from './client'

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
  return get<ScheduledEnvelope[]>('/scheduled', { account, restCache: false })
}

export function cancelScheduled(account: AccountAuth, envelopeId: string): Promise<void> {
  return del<void>(`/scheduled/${encodeURIComponent(envelopeId)}`, undefined, { account })
}
