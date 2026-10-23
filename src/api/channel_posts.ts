import type { ActorType } from './channels'
import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'

export type ChannelPost = {
  id: string
  channelId: string
  authorType: ActorType
  authorId: string
  text: string
  attachmentIds: string[]
  forwardFrom: string | null
  replyToPostId: string | null
  createdAt: number
  editedAt: number | null
  pinnedAt: number | null
  discussionCommentCount: number
}

export type PostReaction = {
  actorType: ActorType
  actorId: string
  emoji: string
  createdAt: number
}

export type PostDiscussion = {
  channelId: string
  postId: string
  linkedGroupId: string | null
  threadId: string
  commentCount: number
}

export type CreatePostInput = {
  text: string
  attachmentIds: string[]
  replyToPostId: string | null
  forwardFrom: string | null
}

/**
 * Newest first, paged by the id of the last post of the previous page.
 *
 * The cursor used to be a unix timestamp, which skipped posts published in the
 * same second as the boundary — the ids are UUIDv7 now, so they order by
 * creation and are unique, and the boundary post is simply excluded.
 */
export function listChannelPosts(
  account: AccountAuth,
  channelId: string,
  query: { before?: string; limit?: number } = {},
): Promise<ChannelPost[]> {
  return callCoreApi<ChannelPost[]>('listChannelPosts', [{
    channelId,
    query: { before: query.before ?? null, limit: query.limit ?? null },
  }], { account })
}

export function createChannelPost(
  account: AccountAuth,
  channelId: string,
  input: CreatePostInput,
  idempotencyKey: string,
): Promise<ChannelPost> {
  return callCoreApi<ChannelPost>('createChannelPost', [channelId, {
    text: input.text,
    attachmentIds: input.attachmentIds,
    replyToPostId: input.replyToPostId,
    forwardFrom: input.forwardFrom,
  }, idempotencyKey], { account })
}

export function editChannelPost(
  account: AccountAuth,
  postId: string,
  text: string,
): Promise<void> {
  return callCoreApi<void>('editChannelPost', [{ postId, text }], { account })
}

export function deleteChannelPost(account: AccountAuth, postId: string): Promise<void> {
  return callCoreApi<void>('deleteChannelPost', [{ postId }], { account })
}

export function pinChannelPost(account: AccountAuth, postId: string): Promise<void> {
  return callCoreApi<void>('pinChannelPost', [{ postId }], { account })
}

export function unpinChannelPost(account: AccountAuth, postId: string): Promise<void> {
  return callCoreApi<void>('unpinChannelPost', [{ postId }], { account })
}

export function listPinnedPosts(
  account: AccountAuth,
  channelId: string,
): Promise<ChannelPost[]> {
  return callCoreApi<ChannelPost[]>('listPinnedPosts', [{ channelId }], { account })
}

export const REACTIONS_PAGE_SIZE = 200
export type ReactionCursor = { beforeCreatedAt: number; beforeActorId: string }
/** Newest first, ordered by (created_at, actor_id). */
export function listPostReactions(account: AccountAuth, postId: string,
  query: Partial<ReactionCursor> & { limit?: number } = {}): Promise<PostReaction[]> {
  return callCoreApi<PostReaction[]>('listPostReactions', [{
    postId,
    query: {
      beforeCreatedAt: query.beforeCreatedAt,
      beforeActorId: query.beforeActorId,
      limit: query.limit ?? REACTIONS_PAGE_SIZE,
    },
  }], { account })
}

/** Loads every reaction page when a feed card needs an exact total and own state. */
export async function listAllPostReactions(account: AccountAuth, postId: string): Promise<PostReaction[]> {
  return callCoreApi<PostReaction[]>('listAllPostReactions', [postId], { account })
}

/** Fetching a single post registers a unique view for the owner analytics. */
export function getChannelPost(account: AccountAuth, postId: string): Promise<ChannelPost> {
  return callCoreApi<ChannelPost>('getChannelPost', [{ postId }], { account })
}

/** One reaction per actor: a repeat replaces the previous emoji. */
export function addPostReaction(
  account: AccountAuth,
  postId: string,
  emoji: string,
): Promise<void> {
  return callCoreApi<void>('addPostReaction', [{ postId, emoji }], { account })
}

export function removePostReaction(account: AccountAuth, postId: string): Promise<void> {
  return callCoreApi<void>('removePostReaction', [{ postId }], { account })
}

export function getPostDiscussion(
  account: AccountAuth,
  postId: string,
): Promise<PostDiscussion> {
  return callCoreApi<PostDiscussion>('getPostDiscussion', [{ postId }], { account })
}
