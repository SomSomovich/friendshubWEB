import type { StoreApi } from 'zustand/vanilla'
import type { AccountStore } from './accountStore'

/** Refreshes the conversation list once per unknown id while coalescing a burst. */
export function requestConversationIfUnknown(
  store: StoreApi<AccountStore>,
  accountId: string,
  conversationId: string | null,
  requested: Set<string>,
): Promise<void> {
  if (conversationId === null || store.getState().conversations.some((entry) => entry.id === conversationId)) {
    return Promise.resolve()
  }

  const key = JSON.stringify([accountId, conversationId])
  if (requested.has(key)) return Promise.resolve()
  requested.add(key)

  let refresh: Promise<boolean>
  try {
    refresh = store.getState().actions.loadConversations()
  } catch (error) {
    requested.delete(key)
    console.warn('[state] could not refresh the conversation list', error)
    return Promise.resolve()
  }

  return refresh.then(
    (refreshed) => {
      // A failed refresh is observable in the result. Release only failed
      // attempts; a successful response that legitimately omits this
      // conversation should not trigger a request per envelope.
      if (!refreshed) requested.delete(key)
    },
    (error: unknown) => {
      requested.delete(key)
      console.warn('[state] could not refresh the conversation list', error)
    },
  )
}
