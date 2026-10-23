import type { SavedEnvelope } from './saved'
import type { HistoryQuery } from './pagination'
import type { Conversation, ConversationKind } from '../types'
import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'

/**
 * The list and detail responses carry exactly the fields of the domain type
 * (plus `members`), so camel casing lines them up without a mapper.
 *
 * The saved conversation lives in `saved.ts`; nothing here duplicates it.
 */

export type DirectConversationRef = {
  id: string
  kind: 'direct'
}

export type ConversationDetail = {
  id: string
  kind: ConversationKind
  title: string | null
  /** Absent for `direct` and `saved`, where nobody created the conversation. */
  createdBy: string | null
  createdAt: number
  updatedAt: number
  expiresAt?: number | null
  closedAt?: number | null
  members: string[]
}

export function listConversations(account: AccountAuth): Promise<Conversation[]> {
  // This response confirms current membership before private rows are shown;
  // the local conversation database supplies the fast first paint instead.
  return callCoreApi<Conversation[]>('listConversations', [], { account })
}

/** Idempotent: the same peer always resolves to the same conversation. */
export function createDirectConversation(
  account: AccountAuth,
  peerFhNumber: string,
  options: { expiresInSeconds?: number } = {},
): Promise<DirectConversationRef> {
  return callCoreApi<DirectConversationRef>('createDirectConversation', [{
    peerFhNumber,
    ...(options.expiresInSeconds === undefined ? {} : { expiresInSeconds: options.expiresInSeconds }),
  }], { account })
}

export type ConversationRead = {
  accountId: string
  /** The newest `server_timestamp` this account has read up to. */
  lastReadAt: number
}

/**
 * Reports how far this account has read (API_FRONTEND.txt §12).
 *
 * `upTo` is a *server* timestamp, which a received message does not carry — the
 * live frame has only the sender's clock. So it is left out and the server uses
 * its own now, which is the only value that can be trusted for "I am looking at
 * this conversation".
 */
export function markConversationRead(
  account: AccountAuth,
  conversationId: string,
  upTo?: number,
): Promise<void> {
  return callCoreApi<void>('markConversationRead', [{ conversationId, upTo: upTo ?? null }], { account })
}

/** Everyone's read markers in a conversation, including this account's own. */
export function getConversationReads(
  account: AccountAuth,
  conversationId: string,
): Promise<ConversationRead[]> {
  return callCoreApi<ConversationRead[]>('getConversationReads', [{ conversationId }], { account })
}

export function getConversation(
  account: AccountAuth,
  conversationId: string,
): Promise<ConversationDetail> {
  return callCoreApi<ConversationDetail>('getConversation', [{ conversationId }], { account })
}

export function leaveConversation(account: AccountAuth, conversationId: string): Promise<void> {
  return callCoreApi<void>('leaveConversation', [{ conversationId }], { account })
}

export function archiveConversation(account: AccountAuth, conversationId: string): Promise<void> {
  return callCoreApi<void>('archiveConversation', [{ conversationId }], { account })
}

export function unarchiveConversation(account: AccountAuth, conversationId: string): Promise<void> {
  return callCoreApi<void>('unarchiveConversation', [{ conversationId }], { account })
}

/** `durationSeconds = null` mutes until further notice; `0` is rejected by the server. */
export function muteConversation(
  account: AccountAuth,
  conversationId: string,
  durationSeconds: number | null,
): Promise<void> {
  return callCoreApi<void>('muteConversation', [{ conversationId, durationSeconds }], { account })
}

export function unmuteConversation(account: AccountAuth, conversationId: string): Promise<void> {
  return callCoreApi<void>('unmuteConversation', [{ conversationId }], { account })
}

/** Device-bound encrypted history; a new device must use own-device history sync. */
export type ConversationEnvelope = SavedEnvelope & { conversationId: string }
export function getConversationEnvelopes(
  account: AccountAuth,
  conversationId: string,
  query: HistoryQuery = {},
): Promise<ConversationEnvelope[]> {
  return callCoreApi<ConversationEnvelope[]>('getConversationEnvelopes', [{
    conversationId,
    before: query.before,
    beforeId: query.beforeId,
    limit: query.limit,
  }], { account })
}
