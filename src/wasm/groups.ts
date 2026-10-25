import { callCore } from './runtime'

/**
 * Group crypto (Signal sender keys). One group message is encrypted once and
 * the same ciphertext is fanned out to every member — unlike pairwise
 * encryption, the sender does not re-encrypt per recipient.
 */

/**
 * Creates (or returns) this device's sender key for a conversation and returns
 * the distribution message as hex. Send it to every member as
 * `ENVELOPE_TYPE_SENDER_KEY` before the first `groupEncrypt`.
 */
export function createSenderKeyDistribution(
  accountId: string,
  localDeviceNumber: number,
  conversationId: string,
): Promise<string> {
  return callCore('create_sender_key_distribution', (core) =>
    core.create_sender_key_distribution(accountId, localDeviceNumber, conversationId),
  )
}

/** Stores a member's sender key received as `ENVELOPE_TYPE_SENDER_KEY`. */
export function processSenderKeyDistribution(
  accountId: string,
  senderAccountId: string,
  senderDeviceNumber: number,
  skdmHex: string,
): Promise<void> {
  return callCore('process_sender_key_distribution', (core) => {
    core.process_sender_key_distribution(accountId, senderAccountId, senderDeviceNumber, skdmHex)
  })
}

/** Encrypts once for the whole group; returns the sender key message as hex. */
export function groupEncrypt(
  accountId: string,
  localDeviceNumber: number,
  conversationId: string,
  plaintextHex: string,
): Promise<string> {
  return callCore('group_encrypt', (core) =>
    core.group_encrypt(accountId, localDeviceNumber, conversationId, plaintextHex),
  )
}

/** Decrypts a group message (an `ENVELOPE_TYPE_MESSAGE` whose ciphertext is not
 *  a pairwise SignalMessage). Returns hex-encoded plaintext. */
export function groupDecrypt(
  accountId: string,
  senderAccountId: string,
  senderDeviceNumber: number,
  skmHex: string,
): Promise<string> {
  return callCore('group_decrypt', (core) =>
    core.group_decrypt(accountId, senderAccountId, senderDeviceNumber, skmHex),
  )
}
