import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'

export type ChatFolder = {
  id: string
  name: string
  position: number
  conversationIds: string[]
  createdAt: number
  updatedAt: number
}

export function listFolders(account: AccountAuth): Promise<ChatFolder[]> {
  return callCoreApi<ChatFolder[]>('listFolders', [], { account })
}

export function createFolder(account: AccountAuth, name: string): Promise<ChatFolder> {
  return callCoreApi<ChatFolder>('createFolder', [{ name }], { account })
}

export function updateFolder(
  account: AccountAuth,
  folderId: string,
  changes: { name?: string; position?: number },
): Promise<void> {
  return callCoreApi<void>('updateFolder', [{ folderId, ...changes }], { account })
}

export function deleteFolder(account: AccountAuth, folderId: string): Promise<void> {
  return callCoreApi<void>('deleteFolder', [{ folderId }], { account })
}

export function addConversationToFolder(
  account: AccountAuth,
  folderId: string,
  conversationId: string,
): Promise<void> {
  return callCoreApi<void>('addConversationToFolder', [{ folderId, conversationId }], { account })
}

export function removeConversationFromFolder(
  account: AccountAuth,
  folderId: string,
  conversationId: string,
): Promise<void> {
  return callCoreApi<void>('removeConversationFromFolder', [{ folderId, conversationId }], { account })
}
