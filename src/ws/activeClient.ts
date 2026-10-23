import type { WsClientLike } from './client'

/**
 * The one open connection, for the one active account.
 *
 * The product model is explicit about this (brief §8): only the active account
 * holds a WebSocket, and switching accounts reuses the same slot. So the crypto
 * layer needs a way to reach "the connection" without every call site threading
 * it through — and a single module-level reference is exactly that model, rather
 * than a shortcut around it.
 */

let activeClient: WsClientLike | null = null
let activeAccountId: string | null = null
const listeners = new Set<() => void>()

export function setActiveClient(client: WsClientLike | null, accountId: string | null = null): void {
  if (activeClient === client && activeAccountId === (client === null ? null : accountId)) return
  activeClient = client
  activeAccountId = client === null ? null : accountId
  for (const listener of listeners) listener()
}

/** The active connection, or `null` when no account is connected. */
export function getActiveClientOrNull(): WsClientLike | null {
  return activeClient
}

/** Account id bound to the current socket, or null when there is no socket. */
export function getActiveClientAccountId(): string | null {
  return activeClient === null ? null : activeAccountId
}

/** Rejects stale account stores while the singleton socket is being replaced. */
export function assertActiveClientAccount(accountId: string): void {
  if (activeClient !== null && activeAccountId !== accountId) {
    throw new Error('[ws] the active connection belongs to another account')
  }
}

/** Prevents a stale screen from using the one socket after an account switch. */
export function isActiveClientForAccount(accountId: string): boolean {
  return activeClient !== null && activeAccountId === accountId
}

export function subscribeActiveClient(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/**
 * The active connection, for callers that cannot proceed without one.
 *
 * Throws instead of returning a client that is not connected: a message that
 * cannot be sent must surface, not be queued somewhere invisible.
 */
export function requireActiveClient(): WsClientLike {
  if (activeClient === null) {
    throw new Error('[ws] no active connection: connect an account before sending')
  }
  return activeClient
}

/** Requires the socket for a specific account, including after async preparation. */
export function requireActiveClientForAccount(accountId: string): WsClientLike {
  const client = requireActiveClient()
  assertActiveClientAccount(accountId)
  return client
}
