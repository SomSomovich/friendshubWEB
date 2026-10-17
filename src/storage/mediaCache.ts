import { openDatabase, type CachedMediaRecord } from './db'

/** Keep recently viewed, decrypted media available across reloads without an unbounded cache. */
const MAX_CACHE_BYTES = 256 * 1024 * 1024

export async function getCachedMedia(
  accountId: string,
  attachmentId: string,
): Promise<CachedMediaRecord | null> {
  const database = await openDatabase()
  const transaction = database.transaction('media_cache', 'readwrite')
  const record = await transaction.store.get([accountId, attachmentId])
  if (record === undefined) {
    await transaction.done
    return null
  }
  await transaction.store.put({ ...record, lastAccessedAt: Date.now() })
  await transaction.done
  return record
}

export async function cacheMedia(record: CachedMediaRecord): Promise<void> {
  if (record.size <= 0 || record.size > MAX_CACHE_BYTES) return

  const database = await openDatabase()
  const existing = await database.getAll('media_cache')
  const replacedSize = existing.find(
    (item) => item.accountId === record.accountId && item.attachmentId === record.attachmentId,
  )?.size ?? 0
  let total = existing.reduce((sum, item) => sum + item.size, 0) - replacedSize + record.size
  const evictions = existing
    .filter((item) => item.accountId !== record.accountId || item.attachmentId !== record.attachmentId)
    .sort((left, right) => left.lastAccessedAt - right.lastAccessedAt)
  const transaction = database.transaction('media_cache', 'readwrite')
  const deletes: Promise<void>[] = []
  for (const item of evictions) {
    if (total <= MAX_CACHE_BYTES) break
    deletes.push(transaction.store.delete([item.accountId, item.attachmentId]))
    total -= item.size
  }
  if (deletes.length > 0) await Promise.all(deletes)
  if (total <= MAX_CACHE_BYTES) {
    await transaction.store.put(record)
  }
  await transaction.done
}
