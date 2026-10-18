import type { PollMetadata } from '../api/polls'
import { parsePollMetadata } from '../utils/polls'
import { openDatabase } from './db'

/** Returns cached plaintext only while it matches the poll's current ciphertext. */
export async function getPollMetadata(
  accountId: string,
  conversationId: string,
  pollId: string,
  encryptedMeta: string,
): Promise<PollMetadata | null> {
  const database = await openDatabase()
  const key: [string, string, string] = [accountId, conversationId, pollId]
  const record = await database.get('poll_metadata', key)
  if (record === undefined) return null
  if (record.encryptedMeta !== encryptedMeta) {
    await database.delete('poll_metadata', key)
    return null
  }
  try {
    const metadata = parsePollMetadata(JSON.parse(record.metadataJson) as unknown)
    if (metadata !== null) return metadata
  } catch {
    // A malformed local cache is disposable; the encrypted source remains intact.
  }
  await database.delete('poll_metadata', key)
  return null
}

export async function savePollMetadata(
  accountId: string,
  conversationId: string,
  pollId: string,
  encryptedMeta: string,
  metadata: PollMetadata,
): Promise<void> {
  const database = await openDatabase()
  await database.put('poll_metadata', {
    accountId,
    conversationId,
    pollId,
    encryptedMeta,
    metadataJson: JSON.stringify(metadata),
  })
}
