import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'

export type AvatarUploadResult = {
  avatarUrl: string
}

const MAX_AVATAR_SIZE_BYTES = 5 * 1024 * 1024

/** Uploads account avatars directly to object storage, then publishes them. */
export async function uploadAvatar(
  account: AccountAuth,
  webpBytes: Uint8Array,
): Promise<AvatarUploadResult> {
  if (webpBytes.byteLength === 0 || webpBytes.byteLength > MAX_AVATAR_SIZE_BYTES) {
    throw new RangeError('Avatar WebP size must be between 1 byte and 5 MiB')
  }

  return callCoreApi<AvatarUploadResult>('uploadAvatar', [webpBytes], { account })
}

export function deleteAvatar(account: AccountAuth): Promise<void> {
  return callCoreApi<void>('deleteAvatar', [], { account })
}

/** A group's picture. Same WebP rule and the same 5 MiB ceiling as an account's. */
export function uploadGroupAvatar(
  account: AccountAuth,
  groupId: string,
  webpBytes: Uint8Array,
): Promise<AvatarUploadResult> {
  return callCoreApi<AvatarUploadResult>('uploadGroupAvatar', [groupId, webpBytes], { account })
}

export function deleteGroupAvatar(account: AccountAuth, groupId: string): Promise<void> {
  return callCoreApi<void>('deleteGroupAvatar', [groupId], { account })
}

/** A channel's picture. */
export function uploadChannelAvatar(
  account: AccountAuth,
  channelId: string,
  webpBytes: Uint8Array,
): Promise<AvatarUploadResult> {
  return callCoreApi<AvatarUploadResult>('uploadChannelAvatar', [channelId, webpBytes], { account })
}

export function deleteChannelAvatar(account: AccountAuth, channelId: string): Promise<void> {
  return callCoreApi<void>('deleteChannelAvatar', [channelId], { account })
}

/** Tracks server avatar references only to refresh already-mounted UI sources. */
const sources = new Map<string, string | null>()
const revisions = new Map<string, number>()
const ACCOUNT_AVATAR_PREFIX = 'fh-avatar:'

export function avatarImageUrl(accountId: string, avatarUrl?: string | null): string {
  if (avatarUrl !== undefined) rememberAvatarUrl(accountId, avatarUrl)
  const revision = revisions.get(accountId) ?? 0
  return `${ACCOUNT_AVATAR_PREFIX}${encodeURIComponent(accountId)}?r=${revision}`
}

/** Converts a UI avatar key or a server-provided image URL into core input. */
export function avatarImageInput(src: string): { accountId: string; cacheKey: number } | { url: string } {
  const match = /^fh-avatar:([^?]+)(?:\?r=(\d+))?$/u.exec(src)
  if (match === null) return { url: src }

  try {
    const accountId = decodeURIComponent(match[1] ?? '')
    if (accountId.length === 0) throw new Error('avatar key is invalid')
    return { accountId, cacheKey: Number(match[2] ?? 0) }
  } catch {
    throw new TypeError('Avatar image key is malformed')
  }
}

/** Advances mounted avatar sources when the opaque server reference changes. */
export function rememberAvatarUrl(accountId: string, avatarUrl: string | null): void {
  if (sources.has(accountId) && sources.get(accountId) === avatarUrl) return
  sources.set(accountId, avatarUrl)
  revisions.set(accountId, (revisions.get(accountId) ?? 0) + 1)
}

/** Records that an account's avatar changed; callers then re-render to pick it up. */
export function invalidateAvatar(accountId: string, avatarUrl?: string | null): void {
  sources.set(accountId, avatarUrl ?? null)
  revisions.set(accountId, (revisions.get(accountId) ?? 0) + 1)
}

/** Keeps the server-provided image reference opaque; friendshub-core fetches it. */
export function resolveAvatarUrl(avatarUrl: string | null | undefined): string | null {
  if (avatarUrl === null || avatarUrl === undefined || avatarUrl.length === 0) return null
  return avatarUrl
}
