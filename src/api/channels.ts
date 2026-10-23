import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'

export type ChannelCreated = {
  conversationId: string
  title: string
  description: string | null
  ownerAccountId: string
  linkedGroupConversationId: string | null
  isPublic: boolean
  createdAt: number
  /** Versioned API-origin path, when the channel has a picture. */
  avatarUrl?: string | null
}

/** Channels admit accounts and bots; every member-shaped row says which. */
export type ActorType = 'account' | 'bot'

export type ChannelMember = {
  actorType: ActorType
  actorId: string
  role: 'owner' | 'admin' | 'subscriber'
  joinedAt: number
}

export type ChannelHandle = {
  handle: string
  handleNormalized: string
}

export type CreateChannelInput = {
  title: string
  description: string | null
  isPublic: boolean
}

export function createChannel(
  account: AccountAuth,
  input: CreateChannelInput,
): Promise<ChannelCreated> {
  return callCoreApi<ChannelCreated>('createChannel', [{
    title: input.title,
    description: input.description,
    isPublic: input.isPublic,
  }], { account })
}

export function listChannelMembers(
  account: AccountAuth,
  channelId: string,
): Promise<ChannelMember[]> {
  return callCoreApi<ChannelMember[]>('listChannelMembers', [{ channelId }], { account })
}

export function setChannelMemberRole(
  account: AccountAuth,
  channelId: string,
  target: { actorType: ActorType; actorId: string; role: 'admin' | 'subscriber' },
): Promise<void> {
  return callCoreApi<void>('setChannelMemberRole', [{
    channelId,
    actorType: target.actorType,
    actorId: target.actorId,
    role: target.role,
  }], { account })
}

export function removeChannelMember(
  account: AccountAuth,
  channelId: string,
  target: { actorType: ActorType; actorId: string },
): Promise<void> {
  return callCoreApi<void>('removeChannelMember', [{
    channelId,
    actorType: target.actorType,
    actorId: target.actorId,
  }], { account })
}

/** `linkedGroupConversationId = null` detaches the discussion group. */
export function setLinkedGroup(
  account: AccountAuth,
  channelId: string,
  linkedGroupConversationId: string | null,
): Promise<void> {
  return callCoreApi<void>('setLinkedGroup', [{ channelId, linkedGroupConversationId }], { account })
}

export function setChannelPublic(
  account: AccountAuth,
  channelId: string,
  isPublic: boolean,
): Promise<void> {
  return callCoreApi<void>('setChannelPublic', [{ channelId, isPublic }], { account })
}

export function setChannelHandle(
  account: AccountAuth,
  channelId: string,
  handle: string,
): Promise<ChannelHandle> {
  return callCoreApi<ChannelHandle>('setChannelHandle', [{ channelId, handle }], { account })
}

export function addChannelBot(
  account: AccountAuth,
  channelId: string,
  botId: string,
): Promise<void> {
  return callCoreApi<void>('addChannelBot', [{ channelId, botId }], { account })
}

/** Publishing rights: owner or admin of the channel. */
export function canPublish(account: AccountAuth, channelId: string): Promise<boolean> {
  return callCoreApi<boolean>('canPublish', [channelId], { account })
}

/** Idempotent; the owner cannot unsubscribe from their own channel. */
export function subscribeChannel(account: AccountAuth, channelId: string): Promise<void> {
  return callCoreApi<void>('subscribeChannel', [{ channelId }], { account })
}

export function unsubscribeChannel(account: AccountAuth, channelId: string): Promise<void> {
  return callCoreApi<void>('unsubscribeChannel', [{ channelId }], { account })
}

export type ChannelDetail = ChannelCreated & {
  handle: string | null
  handleNormalized: string | null
  memberCount: number
  updatedAt: number
}
export type PublicChannel = Omit<ChannelDetail, 'isPublic' | 'linkedGroupConversationId'>
export type ChannelByHandle = {
  conversationId: string; title: string; description: string | null
  memberCount: number; alreadyMember: boolean; avatarUrl?: string | null
}
export type ChannelAnalytics = { posts: { postId: string; views: number }[] }

export function getChannel(account: AccountAuth, channelId: string): Promise<ChannelDetail> {
  return callCoreApi<ChannelDetail>('getChannel', [{ channelId }], { account })
}
export function listPublicChannels(account: AccountAuth, limit = 50): Promise<PublicChannel[]> {
  return callCoreApi<PublicChannel[]>('listPublicChannels', [{ query: { limit } }], { account })
}
export function getChannelByHandle(account: AccountAuth, handle: string): Promise<ChannelByHandle> {
  return callCoreApi<ChannelByHandle>('getChannelByHandle', [{ handle }], { account })
}
export function deleteChannel(account: AccountAuth, channelId: string): Promise<void> {
  return callCoreApi<void>('deleteChannel', [{ channelId }], { account })
}
export function transferChannelOwnership(account: AccountAuth, channelId: string, newOwnerAccountId: string): Promise<void> {
  return callCoreApi<void>('transferChannelOwnership', [{ channelId, newOwnerAccountId }], { account })
}
export function getChannelAnalytics(account: AccountAuth, channelId: string): Promise<ChannelAnalytics> {
  return callCoreApi<ChannelAnalytics>('getChannelAnalytics', [{ channelId }], { account })
}
