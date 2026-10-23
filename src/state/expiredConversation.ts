import { listFolders, removeConversationFromFolder } from '../api/folders'
import { deleteConversationLocally } from '../storage/conversations'
import { forgetTemporaryRoomExpiry } from '../storage/temporaryRooms'
import { removeConversationFromOutbox } from './outbox'
import type { Account } from '../types'
import type { StoreApi } from 'zustand/vanilla'
import type { AccountStore } from './accountStore'

const activeCleanups = new Map<string, Promise<void>>()

export function cleanupExpiredConversation(
  account: Account,
  store: StoreApi<AccountStore>,
  conversationId: string,
): Promise<void> {
  const key = JSON.stringify([account.id, conversationId])
  const active = activeCleanups.get(key)
  if (active !== undefined) return active

  const cleanup = performExpiredConversationCleanup(account, store, conversationId)
  activeCleanups.set(key, cleanup)
  void cleanup.then(
    () => {
      if (activeCleanups.get(key) === cleanup) activeCleanups.delete(key)
    },
    () => {
      if (activeCleanups.get(key) === cleanup) activeCleanups.delete(key)
    },
  )
  return cleanup
}

async function performExpiredConversationCleanup(
  account: Account,
  store: StoreApi<AccountStore>,
  conversationId: string,
): Promise<void> {
  void forgetTemporaryRoomExpiry(account.id, conversationId)
    .catch((error: unknown) => {
      console.warn('[state] an expired conversation marker could not be removed', error)
    })
  await removeConversationFromOutbox(account.id, conversationId)
  await deleteConversationLocally(account.id, conversationId)
  store.getState().actions.dropConversationMessages(conversationId)
  store.setState((state) => ({ messagesVersion: state.messagesVersion + 1 }))
  await removeExpiredConversationFromFolders(account, conversationId)
  store.setState((state) => ({ foldersVersion: state.foldersVersion + 1 }))
  await store.getState().actions.loadConversations()
}

async function removeExpiredConversationFromFolders(
  account: Account,
  conversationId: string,
): Promise<void> {
  try {
    const folders = await listFolders(account)
    const containing = folders.filter((folder) => folder.conversationIds.includes(conversationId))
    const results = await Promise.allSettled(
      containing.map((folder) => removeConversationFromFolder(account, folder.id, conversationId)),
    )
    if (results.some((result) => result.status === 'rejected')) {
      console.warn('[state] an expired conversation could not be removed from every folder')
    }
  } catch (error) {
    console.warn('[state] expired conversation folders could not be refreshed', error)
  }
}
