import type { AccountAuth } from './auth'
import type { HistoryQuery } from './pagination'
import { callCoreApi } from './coreClient'

/**
 * Saved Messages (API_FRONTEND.txt §10) — the conversation an account has with
 * itself. Kept in its own module because the rules differ from every other
 * conversation: no invites, no presence, no reactions, and no TTL cleanup.
 *
 * `getSavedConversation`/`getSavedMessages` live here and not in
 * `conversations.ts`, which the subphase spec also mentioned: one endpoint
 * should have one implementation.
 */

export type SavedConversation = {
  conversationId: string
  kind: 'saved'
  createdAt: number
}

export type SavedEnvelope = {
  envelopeId: string
  senderAccountId: string
  senderDeviceNumber: number
  recipientDeviceNumber: number
  envelopeType: number
  isPrekeyMessage: boolean
  ciphertext: string
  clientTimestamp: number
  serverTimestamp: number
}

/** Idempotent: creates the conversation on first use and returns its id. */
export function getSavedConversation(account: AccountAuth): Promise<SavedConversation> {
  return callCoreApi<SavedConversation>('getSavedConversation', [], { account })
}

/**
 * History for the *current* device, newest first.
 *
 * Continue with both serverTimestamp and envelopeId of the last raw envelope.
 * Answers 404 when the saved conversation has not been created yet.
 */
export function getSavedMessages(
  account: AccountAuth,
  query: HistoryQuery & { envelopeType?: number } = {},
): Promise<SavedEnvelope[]> {
  return callCoreApi<SavedEnvelope[]>('getSavedMessages', [{
    before: query.before ?? null,
    beforeId: query.beforeId ?? null,
    limit: query.limit ?? null,
    envelopeType: query.envelopeType ?? null,
  }], { account })
}
