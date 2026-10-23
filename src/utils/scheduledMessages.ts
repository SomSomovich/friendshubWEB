import type { ScheduledEnvelope } from '../api/scheduled'

export type ScheduledMessage = {
  key: string
  sendAt: number
  createdAt: number
  envelopeIds: string[]
}

/** Groups every scheduled device envelope that belongs to the same message. */
export function groupScheduled(items: ScheduledEnvelope[], conversationId: string): ScheduledMessage[] {
  const groups = new Map<string, ScheduledMessage>()
  const deviceOccurrences = new Map<string, number>()
  for (const item of items) {
    if (item.conversationId !== conversationId) continue
    // All device copies of a scheduled send share these envelope fields. The
    // API does not expose the encrypted message id, so include the recipient
    // account to avoid combining different recipients' device copies into one
    // device count while still allowing the row to cancel all its siblings.
    const messageKey = JSON.stringify([
      item.conversationId,
      item.recipientAccountId,
      item.envelopeType,
      item.clientTimestamp,
      item.sendAt,
    ])
    // The contract has no logical message id and timestamps have second-level
    // precision. If two sends share the visible fields, pair each device's
    // first copy together, its second copy together, and so on instead of
    // merging every same-second send into one row.
    const deviceKey = JSON.stringify([messageKey, item.recipientDeviceNumber])
    const occurrence = deviceOccurrences.get(deviceKey) ?? 0
    deviceOccurrences.set(deviceKey, occurrence + 1)
    const groupKey = JSON.stringify([messageKey, occurrence])
    const existing = groups.get(groupKey)
    if (existing !== undefined) {
      existing.envelopeIds.push(item.envelopeId)
      continue
    }
    groups.set(groupKey, {
      key: groupKey,
      sendAt: item.sendAt,
      createdAt: item.clientTimestamp,
      envelopeIds: [item.envelopeId],
    })
  }
  return [...groups.values()]
    .map((message) => ({ ...message, envelopeIds: message.envelopeIds.sort() }))
    .sort((a, b) => a.sendAt - b.sendAt || a.createdAt - b.createdAt || a.key.localeCompare(b.key))
}
