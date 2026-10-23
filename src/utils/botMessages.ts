import type { BotMessage } from '../api/bots'

export function mergeBotMessages(current: BotMessage[], incoming: BotMessage[]): BotMessage[] {
  const messages = new Map(current.map((message) => [message.id, message]))
  for (const message of incoming) {
    const cached = messages.get(message.id)
    const cachedDeletionIsNewer = cached?.deletedAt != null && !message.isDeleted
    const cachedEditIsNewer = cached?.editedAt != null &&
      (message.editedAt == null || cached.editedAt > message.editedAt)
    if (message.isDeleted || (!cachedDeletionIsNewer && !cachedEditIsNewer)) {
      messages.set(message.id, message)
    }
  }
  return [...messages.values()].sort((left, right) => left.createdAt - right.createdAt || left.id.localeCompare(right.id))
}
