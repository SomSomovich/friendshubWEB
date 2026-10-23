import { nowSeconds } from '../utils/time'
import { getSetting, updateSetting } from '../storage/settings'
import { openDatabase, type MessageRecord } from '../storage/db'

const activeFlushes = new Map<string, Promise<void>>()

/**
 * Messages written while there was no connection to send them over.
 *
 * Kept in the settings store as one JSON array per account rather than in a
 * store of its own: the queue is short, it is read and written whole, and a
 * second object store would need a database version bump — which drops every
 * user's history — for a list that is usually empty.
 */

export type OutboxItem = {
  /** The `envelopeId` of the placeholder message this belongs to. */
  id: string
  conversationId: string
  plaintext: string
  /** When the message was written, which is what its payload will carry. */
  createdAt: number
  /** Stable logical message id retained across uncertain upload retries. */
  messageId?: string
  queuedAt: number
}

function key(accountId: string): string {
  return `outbox:${accountId}`
}

export async function listOutbox(accountId: string): Promise<OutboxItem[]> {
  const raw = await getSetting(key(accountId))
  return parseOutbox(raw)
}

function parseOutbox(raw: string | null): OutboxItem[] {
  if (raw === null) {
    return []
  }

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }
    return parsed.filter(isOutboxItem)
  } catch (error) {
    console.warn('[outbox] the stored queue is unreadable', error)
    return []
  }
}

export async function enqueue(accountId: string, item: Omit<OutboxItem, 'queuedAt'>): Promise<void> {
  await updateSetting(key(accountId), (raw) => {
    const queue = parseOutbox(raw)
    queue.push({ ...item, queuedAt: nowSeconds() })
    return JSON.stringify(queue)
  })
}

/** Stores the offline placeholder and its queue entry in one IndexedDB commit. */
export async function enqueueWithPlaceholder(
  accountId: string,
  item: Omit<OutboxItem, 'queuedAt'>,
  placeholder: MessageRecord,
): Promise<void> {
  const database = await openDatabase()
  const transaction = database.transaction(['messages', 'settings'], 'readwrite')
  const settings = transaction.objectStore('settings')
  const queueSettingKey = key(accountId)
  const done = transaction.done
  try {
    const current = await settings.get(queueSettingKey)
    const queue = parseOutbox(current?.value ?? null)
    queue.push({ ...item, queuedAt: nowSeconds() })
    await Promise.all([
      transaction.objectStore('messages').put(placeholder),
      settings.put({ key: queueSettingKey, value: JSON.stringify(queue) }),
    ])
    await done
  } catch (error) {
    await done.catch(() => {})
    throw error
  }
}

export async function removeFromOutbox(accountId: string, id: string): Promise<void> {
  await updateSetting(key(accountId), (raw) =>
    JSON.stringify(parseOutbox(raw).filter((item) => item.id !== id)),
  )
}

/** Drops messages whose conversation can no longer accept deliveries. */
export async function removeConversationFromOutbox(accountId: string, conversationId: string): Promise<void> {
  await withOutboxLock(accountId, () => updateSetting(key(accountId), (raw) =>
    JSON.stringify(parseOutbox(raw).filter((item) => item.conversationId !== conversationId)),
  ))
}

export async function setOutboxMessageId(accountId: string, id: string, messageId: string): Promise<void> {
  await updateSetting(key(accountId), (raw) => JSON.stringify(
    parseOutbox(raw).map((item) => item.id === id ? { ...item, messageId } : item),
  ))
}

/** Deduplicates same-tab flushes and serializes them across browser tabs. */
export function runOutboxFlush(accountId: string, work: () => Promise<void>): Promise<void> {
  const existing = activeFlushes.get(accountId)
  if (existing !== undefined) return existing

  const flush = withOutboxLock(accountId, work)
  const tracked = flush.finally(() => {
    if (activeFlushes.get(accountId) === tracked) activeFlushes.delete(accountId)
  })
  activeFlushes.set(accountId, tracked)
  return tracked
}

function withOutboxLock<T>(accountId: string, work: () => Promise<T>): Promise<T> {
  if (typeof navigator !== 'undefined' && navigator.locks) {
    return navigator.locks.request(`friendshub_outbox_${accountId}`, () => work())
  }
  return Promise.resolve().then(work)
}

function isOutboxItem(value: unknown): value is OutboxItem {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const candidate = value as Partial<OutboxItem>
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.conversationId === 'string' &&
    typeof candidate.plaintext === 'string' &&
    typeof candidate.createdAt === 'number' &&
    typeof candidate.queuedAt === 'number' &&
    (candidate.messageId === undefined || typeof candidate.messageId === 'string')
  )
}
