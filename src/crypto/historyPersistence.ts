import { nowMillis } from '../utils/time'
import { withCryptoLock } from '../storage/crypto_state'
import { openDatabase, type AttachmentRecord, type HistoryProgressRecord, type MessageRecord } from '../storage/db'

/** Checks whether a non-message envelope has already advanced this account's history state. */
export async function hasHistoryProgress(accountId: string, envelopeId: string): Promise<boolean> {
  const database = await openDatabase()
  return (await database.get('history_progress', [accountId, envelopeId])) !== undefined
}

/** Commits progress for a decoded non-message envelope with its consumed WASM state. */
export async function saveHistoryProgressAndSnapshot(
  accountId: string,
  envelopeId: string,
  snapshotJson: string,
): Promise<void> {
  await withCryptoLock(accountId, async () => {
    const database = await openDatabase()
    const transaction = database.transaction(['history_progress', 'crypto_state'], 'readwrite')
    const progress: HistoryProgressRecord = { accountId, envelopeId }
    try {
      await Promise.all([
        transaction.objectStore('history_progress').put(progress),
        transaction.objectStore('crypto_state').put({ accountId, json: snapshotJson, updatedAt: nowMillis() }),
      ])
      await transaction.done
    } catch (error) {
      await transaction.done.catch(() => undefined)
      throw error
    }
  })
}

/** Commits a history message and the WASM state that consumed its ciphertext atomically. */
export async function saveHistoryMessageAndSnapshot(
  accountId: string,
  message: MessageRecord,
  snapshotJson: string,
): Promise<void> {
  await withCryptoLock(accountId, async () => {
    const database = await openDatabase()
    const transaction = database.transaction(['messages', 'crypto_state'], 'readwrite')
    try {
      await Promise.all([
        transaction.objectStore('messages').put(message),
        transaction.objectStore('crypto_state').put({ accountId, json: snapshotJson, updatedAt: nowMillis() }),
      ])
      await transaction.done
    } catch (error) {
      await transaction.done.catch(() => undefined)
      throw error
    }
  })
}

/** Commits a history attachment key and the WASM state that consumed its envelope atomically. */
export async function saveHistoryAttachmentKeyAndSnapshot(
  accountId: string,
  envelopeId: string,
  attachmentId: string,
  keyHex: string,
  baseNonceHex: string,
  conversationId: string | null,
  snapshotJson: string,
): Promise<void> {
  await withCryptoLock(accountId, async () => {
    const database = await openDatabase()
    const transaction = database.transaction(['attachments', 'crypto_state', 'history_progress'], 'readwrite')
    try {
      const store = transaction.objectStore('attachments')
      const existing = await store.get([accountId, attachmentId])
      const record: AttachmentRecord = existing ?? {
        id: attachmentId,
        accountId,
        conversationId: conversationId ?? '',
        totalSize: 0,
        chunkCount: 0,
        kind: 'attachment',
        keyHex: null,
        baseNonceHex: null,
        contentType: null,
        fileName: null,
        localPath: null,
      }
      const progress: HistoryProgressRecord = { accountId, envelopeId }
      await Promise.all([
        store.put({
          ...record,
          keyHex: record.keyHex ?? keyHex,
          baseNonceHex: record.baseNonceHex ?? baseNonceHex,
        }),
        transaction.objectStore('crypto_state').put({ accountId, json: snapshotJson, updatedAt: nowMillis() }),
        transaction.objectStore('history_progress').put(progress),
      ])
      await transaction.done
    } catch (error) {
      await transaction.done.catch(() => undefined)
      throw error
    }
  })
}
