import { restore, snapshot, type IdentityChange } from '../wasm'
import type { ConversationEnvelope } from '../api/conversations'
import { getMessage, getMessageByMessageId } from '../storage/messages'
import type { MessageRecord } from '../storage/db'
import type { Account, Envelope } from '../types'
import { ENVELOPE_TYPE_ATTACHMENT_KEY, ENVELOPE_TYPE_MESSAGE, ENVELOPE_TYPE_SENDER_KEY, ENVELOPE_TYPE_SYNC } from '../ws/envelopeTypes'
import { buildMessageRecord, handleEnvelope } from './receive'
import { runReceiveWork } from './receiveQueue'
import { persistSnapshot } from './snapshot'
import { hasHistoryProgress, saveHistoryAttachmentKeyAndSnapshot, saveHistoryMessageAndSnapshot, saveHistoryProgressAndSnapshot } from './historyPersistence'

export const DEVICE_HISTORY_PAGE_SIZE = 200
export type HistoryPageResult = { messages: MessageRecord[]; available: MessageRecord[]; identityChanges: IdentityChange[]; existing: number; unavailable: number; ignored: number }

async function rollbackFailedHistoryRow(accountId: string, snapshotJson: string, failure: unknown): Promise<never> {
  try {
    await restore(accountId, snapshotJson)
  } catch (restoreFailure) {
    throw new AggregateError([failure, restoreFailure], 'HTTP history replay failed and WASM state rollback also failed', { cause: restoreFailure })
  }
  throw failure
}

/**
 * Best effort only: spent Signal keys cannot be recreated from ciphertext.
 * Existing rows retain their edits/reactions. Historical controls and calls are
 * not replayed over newer local state; own-device sync transfers the final state.
 * A failed decrypt or durable write rejects this page so callers cannot advance
 * the cursor beyond ciphertext that was not committed with its ratchet state.
 */
export async function restoreEnvelopePage(account: Account, conversationId: string,
  rows: ConversationEnvelope[], decode = handleEnvelope): Promise<HistoryPageResult> {
  const result: HistoryPageResult = { messages: [], available: [], identityChanges: [], existing: 0, unavailable: 0, ignored: 0 }
  const allowed = new Set([ENVELOPE_TYPE_MESSAGE, ENVELOPE_TYPE_SYNC, ENVELOPE_TYPE_SENDER_KEY, ENVELOPE_TYPE_ATTACHMENT_KEY])
  const ordered = [...rows].sort((a, b) => a.serverTimestamp - b.serverTimestamp || a.envelopeId.localeCompare(b.envelopeId))
  for (const row of ordered) {
    await runReceiveWork(account.id, async () => {
      if (row.conversationId !== conversationId || row.recipientDeviceNumber !== account.deviceNumber) {
        result.unavailable++; return
      }
      const stored = await getMessage(account.id, row.envelopeId)
      if (stored) {
        await persistSnapshot(account.id)
        result.existing++
        result.available.push(stored)
        return
      }
      if (!allowed.has(row.envelopeType)) { result.ignored++; return }
      if (await hasHistoryProgress(account.id, row.envelopeId)) return
      const priorSnapshot = await snapshot(account.id)
      try {
        const envelope: Envelope = { ...row, recipientAccountId: account.id, senderIsBot: false }
        const received = await decode(account, envelope)
        if (received.kind === 'attachment_key') {
          const snapshotJson = await snapshot(account.id)
          await saveHistoryAttachmentKeyAndSnapshot(account.id, row.envelopeId, received.payload.attachment_id, received.payload.key_hex,
            received.payload.base_nonce_hex, received.payload.conversation_id, snapshotJson)
          if (received.identityChanges.length > 0) result.identityChanges = received.identityChanges
          return
        }
        if (received.kind !== 'message') {
          const snapshotJson = await snapshot(account.id)
          await saveHistoryProgressAndSnapshot(account.id, row.envelopeId, snapshotJson)
          if (received.kind !== 'sender_key') result.ignored++
          if (received.identityChanges.length > 0) result.identityChanges = received.identityChanges
          return
        }
        const logicalId = received.payload.kind === 'poll' ? received.payload.poll_id : received.payload.message_id
        const existing = await getMessageByMessageId(account.id, conversationId, logicalId)
        if (existing) {
          const snapshotJson = await snapshot(account.id)
          await saveHistoryProgressAndSnapshot(account.id, row.envelopeId, snapshotJson)
          if (received.identityChanges.length > 0) result.identityChanges = received.identityChanges
          result.existing++; result.available.push(existing); return
        }
        const record = buildMessageRecord(account, conversationId, envelope, received.payload, 'sent', row.serverTimestamp)
        const snapshotJson = await snapshot(account.id)
        await saveHistoryMessageAndSnapshot(account.id, record, snapshotJson)
        if (received.identityChanges.length > 0) result.identityChanges = received.identityChanges
        result.messages.push(record)
        result.available.push(record)
      } catch (error) {
        await rollbackFailedHistoryRow(account.id, priorSnapshot, error)
      }
    })
  }
  return result
}
