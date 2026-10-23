/**
 * Bridges successful core-owned API mutations to account-scoped UI refreshes.
 * Response caching and server request policy live in friendshub-core.
 */
const updateListeners = new Map<string, Set<() => void>>()
const pendingNotifications = new Set<string>()
let notificationQueued = false

export function subscribeRestCacheUpdates(sessionToken: string, listener: () => void): () => void {
  let listeners = updateListeners.get(sessionToken)
  if (listeners === undefined) {
    listeners = new Set()
    updateListeners.set(sessionToken, listeners)
  }
  listeners.add(listener)

  return () => {
    listeners?.delete(listener)
    if (listeners?.size === 0) updateListeners.delete(sessionToken)
  }
}

export function notifyRestCacheUpdated(sessionToken: string | undefined): void {
  if (sessionToken === undefined) return
  pendingNotifications.add(sessionToken)
  if (notificationQueued) return
  notificationQueued = true

  queueMicrotask(() => {
    notificationQueued = false
    for (const token of pendingNotifications) {
      for (const listener of updateListeners.get(token) ?? []) listener()
    }
    pendingNotifications.clear()
  })
}
