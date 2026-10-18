import { openDatabase } from './db'

function isPollOptionText(value: unknown): value is string {
  return typeof value === 'string' && [...value].length > 0 && [...value].length <= 128
}

/** Reads plaintext only when it still belongs to the exact immutable ciphertext. */
export async function getPollOptionText(
  accountId: string,
  conversationId: string,
  pollId: string,
  optionId: string,
  encryptedMeta: string,
): Promise<string | null> {
  const database = await openDatabase()
  const key: [string, string, string, string] = [accountId, conversationId, pollId, optionId]
  const record = await database.get('poll_option_texts', key)
  if (record === undefined) return null
  if (record.encryptedMeta !== encryptedMeta || !isPollOptionText(record.text)) {
    await database.delete('poll_option_texts', key)
    return null
  }
  return record.text
}

/** Stores a successfully decrypted or locally authored option by its ciphertext identity. */
export async function savePollOptionText(
  accountId: string,
  conversationId: string,
  pollId: string,
  optionId: string,
  encryptedMeta: string,
  text: string,
): Promise<void> {
  if (!isPollOptionText(text)) throw new Error('invalid poll option text')
  const database = await openDatabase()
  await database.put('poll_option_texts', {
    accountId,
    conversationId,
    pollId,
    optionId,
    encryptedMeta,
    text,
  })
}
