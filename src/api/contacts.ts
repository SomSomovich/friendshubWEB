import type { AccountAuth } from './auth'
import { rememberAvatarUrl } from './avatars'
import { callCoreApi } from './coreClient'

export type Contact = {
  targetAccountId: string
  /** The name this account chose for the contact; `null` if never set. */
  localUsername: string | null
  userId: number
  fhNumber: string
  username: string
  avatarUrl: string | null
}

export type BlockedAccount = {
  accountId: string
  fhNumber: string
  username: string
  avatarUrl: string | null
  blockedAt: number
}

function rememberContactAvatars(contacts: Contact[]): Contact[] {
  for (const contact of contacts) {
    rememberAvatarUrl(contact.targetAccountId, contact.avatarUrl)
  }
  return contacts
}

export function listContacts(account: AccountAuth): Promise<Contact[]> {
  return callCoreApi<Contact[]>('listContacts', [], { account }).then(rememberContactAvatars)
}

/**
 * Search over this account's own contacts (API_FRONTEND.txt §5).
 *
 * Matches the local name, the account's own name and the FH number — the three
 * things a person might type. At least three characters, like the global search.
 */
export function searchContacts(account: AccountAuth, query: string, limit = 30): Promise<Contact[]> {
  return callCoreApi<Contact[]>('searchContacts', [{ query, limit }], { account }).then(rememberContactAvatars)
}

/** Adds a contact or updates the local name; `localUsername` is 1..64 chars. */
export function addContact(
  account: AccountAuth,
  input: { targetFhNumber: string; localUsername: string },
): Promise<Contact> {
  return callCoreApi<Contact>('addContact', [{
    targetFhNumber: input.targetFhNumber,
    localUsername: input.localUsername,
  }], { account }).then((contact) => {
    rememberAvatarUrl(contact.targetAccountId, contact.avatarUrl)
    return contact
  })
}

export function removeContact(account: AccountAuth, targetAccountId: string): Promise<void> {
  return callCoreApi<void>('removeContact', [{ targetAccountId }], { account })
}

export function listBlocks(account: AccountAuth): Promise<BlockedAccount[]> {
  return callCoreApi<BlockedAccount[]>('listBlocks', [], { account })
}

/** Envelopes between two accounts blocked in either direction are dropped silently. */
export function blockAccount(account: AccountAuth, targetAccountId: string): Promise<void> {
  return callCoreApi<void>('blockAccount', [{ targetAccountId }], { account })
}

export function unblockAccount(account: AccountAuth, targetAccountId: string): Promise<void> {
  return callCoreApi<void>('unblockAccount', [{ targetAccountId }], { account })
}
