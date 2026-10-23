import { createPoll, type CreatePollInput, type PollItem, type PollMetadata } from '../api/polls'
import { persistSnapshot } from './snapshot'
import { ensureSenderKeyDistributed, resolveGroupMemberAccounts } from './groups'
import { ownDeviceCopies } from './send'
import { buildEnvelope, resolvePeerDevices } from './envelopes'
import { groupDecrypt, groupEncrypt } from '../wasm'
import { base64ToHex, hexToBase64 } from '../utils/base64'
import { hexToUtf8, utf8ToHex } from '../utils/hex'
import { nowSeconds } from '../utils/time'
import { requireActiveClientForAccount } from '../ws/activeClient'
import { ENVELOPE_TYPE_MESSAGE } from '../ws/envelopeTypes'
import type { Account, Envelope } from '../types'

export type CreatedPoll = {
  item: PollItem
  metadata: PollMetadata
  /** REST creation succeeded even when this device's history copy could not be sent. */
  historySynced: boolean
}

/** Encrypts the poll metadata with the conversation sender-key and creates its REST record. */
export async function createConversationPoll(
  account: Account,
  conversationId: string,
  metadata: PollMetadata,
  settings: Omit<CreatePollInput, 'encryptedMeta' | 'optionIds'>,
): Promise<CreatedPoll> {
  await ensureSenderKeyDistributed(account, conversationId)
  const encryptedMeta = await encryptForConversation(account, conversationId, metadata)
  const item = await createPoll(account, conversationId, {
    ...settings,
    encryptedMeta,
    optionIds: metadata.options.map((option) => option.id),
  })

  let historySynced = true
  try {
    await sendPollHistoryEnvelope(account, conversationId, item.id, metadata)
  } catch (error) {
    // The REST poll is already authoritative and visible to members. Keep it;
    // report the missing encrypted history copy without suggesting creation failed.
    historySynced = false
    console.error('[polls] the poll was created but its history envelope was not sent', error)
  }
  return { item, metadata, historySynced }
}

/** Encrypts a user-proposed answer with the same sender-key used by poll metadata. */
export async function encryptPollOption(
  account: Account,
  conversationId: string,
  text: string,
): Promise<string> {
  await ensureSenderKeyDistributed(account, conversationId)
  return encryptForConversation(account, conversationId, { text })
}

export async function decryptPollMetadata(
  account: Account,
  senderAccountId: string,
  senderDeviceNumber: number,
  encryptedMeta: string,
): Promise<unknown> {
  const plaintextHex = await groupDecrypt(
    account.id,
    senderAccountId,
    senderDeviceNumber,
    base64ToHex(encryptedMeta),
  )
  await persistSnapshot(account.id)
  return JSON.parse(hexToUtf8(plaintextHex)) as unknown
}

async function encryptForConversation(
  account: Account,
  conversationId: string,
  metadata: unknown,
): Promise<string> {
  const plaintextHex = utf8ToHex(JSON.stringify(metadata))
  const ciphertextHex = await groupEncrypt(account.id, account.deviceNumber, conversationId, plaintextHex)
  await persistSnapshot(account.id)
  return hexToBase64(ciphertextHex)
}

/**
 * Keep a poll in the encrypted conversation history as well as in the REST
 * poll API. The API creates its own poll id, so this copy follows the response
 * and uses that id to join the two records on every device.
 */
async function sendPollHistoryEnvelope(
  account: Account,
  conversationId: string,
  pollId: string,
  metadata: PollMetadata,
): Promise<void> {
  const members = await resolveGroupMemberAccounts(account, conversationId)
  await ensureSenderKeyDistributed(account, conversationId, members)
  const payloadHex = utf8ToHex(JSON.stringify({
    kind: 'poll',
    poll_id: pollId,
    title: metadata.title,
    description: metadata.description,
    options: metadata.options,
  }))
  const ciphertextHex = await groupEncrypt(account.id, account.deviceNumber, conversationId, payloadHex)
  const envelopes: Envelope[] = []
  const createdAt = nowSeconds()
  for (const memberAccountId of members) {
    for (const device of await resolvePeerDevices(account, memberAccountId)) {
      envelopes.push(buildEnvelope({
        senderAccountId: account.id,
        senderDeviceNumber: account.deviceNumber,
        recipientAccountId: memberAccountId,
        recipientDeviceNumber: device.deviceNumber,
        envelopeType: ENVELOPE_TYPE_MESSAGE,
        isPrekeyMessage: false,
        ciphertextHex,
        conversationId,
        clientTimestamp: createdAt,
      }))
    }
  }
  envelopes.push(...await ownDeviceCopies(account, payloadHex, ENVELOPE_TYPE_MESSAGE, conversationId))
  if (envelopes.length > 0) await requireActiveClientForAccount(account.id).uploadEnvelopes(envelopes)
  await persistSnapshot(account.id)
}
