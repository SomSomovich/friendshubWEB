import { API_BASE_URL, del, post, request } from './client'
import type { AccountAuth } from './auth'
import { ApiError } from './errors'

export type AvatarUploadResult = {
  avatarUrl: string
}

type AvatarUploadSession = {
  uploadId: string
  sizeBytes: number
  url: string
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

  return uploadAvatarAttempt(account, webpBytes, true)
}

async function uploadAvatarAttempt(
  account: AccountAuth,
  webpBytes: Uint8Array,
  restartAfterNotFound: boolean,
): Promise<AvatarUploadResult> {
  const upload = await post<AvatarUploadSession>(
    '/avatars/me/uploads',
    { size_bytes: webpBytes.byteLength },
    { account },
  )
  if (upload.sizeBytes !== webpBytes.byteLength) {
    throw new Error('Avatar upload session returned a different byte length')
  }

  // The presigned URL is absolute. Omitting account and custom headers keeps
  // FriendsHub credentials off the object-storage request.
  await request<void>('PUT', upload.url, undefined, { rawBody: webpBytes })

  try {
    return await finalizeAvatarUpload(account, upload.uploadId)
  } catch (error) {
    if (!restartAfterNotFound || !(error instanceof ApiError) || error.status !== 404) {
      throw error
    }
  }

  // A finalization 404 means this session can no longer be used; begin a fresh
  // session and upload the same bytes once rather than looping indefinitely.
  return uploadAvatarAttempt(account, webpBytes, false)
}

async function finalizeAvatarUpload(
  account: AccountAuth,
  uploadId: string,
): Promise<AvatarUploadResult> {
  const finalize = (): Promise<AvatarUploadResult> =>
    post<AvatarUploadResult>(
      `/avatars/me/uploads/${encodeURIComponent(uploadId)}/finalize`,
      undefined,
      { account },
    )

  try {
    return await finalize()
  } catch (error) {
    if (!(error instanceof ApiError) || (error.status !== 0 && error.status !== 504)) {
      throw error
    }
  }

  // Finalization is idempotent for this upload ID; the first response may have
  // been lost after the server already published the avatar.
  return finalize()
}

export function deleteAvatar(account: AccountAuth): Promise<void> {
  return del<void>('/avatars/me', undefined, { account })
}

/** A group's picture. Same WebP rule and the same 5 MiB ceiling as an account's. */
export function uploadGroupAvatar(
  account: AccountAuth,
  groupId: string,
  webpBytes: Uint8Array,
): Promise<AvatarUploadResult> {
  return post<AvatarUploadResult>(`/groups/${encodeURIComponent(groupId)}/avatar`, undefined, {
    account,
    rawBody: webpBytes,
    headers: { 'Content-Type': 'image/webp' },
  })
}

export function deleteGroupAvatar(account: AccountAuth, groupId: string): Promise<void> {
  return del<void>(`/groups/${encodeURIComponent(groupId)}/avatar`, undefined, { account })
}

/** A channel's picture. */
export function uploadChannelAvatar(
  account: AccountAuth,
  channelId: string,
  webpBytes: Uint8Array,
): Promise<AvatarUploadResult> {
  return post<AvatarUploadResult>(`/channels/${encodeURIComponent(channelId)}/avatar`, undefined, {
    account,
    rawBody: webpBytes,
    headers: { 'Content-Type': 'image/webp' },
  })
}

export function deleteChannelAvatar(account: AccountAuth, channelId: string): Promise<void> {
  return del<void>(`/channels/${encodeURIComponent(channelId)}/avatar`, undefined, { account })
}

/**
 * Public URL for an avatar image — usable straight in `<img src>`.
 *
 * The endpoint needs no authentication, which is why this is a plain string
 * builder rather than a request: the browser fetches it as an image, and the 404
 * for an account without an avatar is handled by the image's own error path.
 */

/** Latest server versions and local cache busters for account avatar URLs. */
const versions = new Map<string, string>()

export function avatarImageUrl(accountId: string, avatarUrl?: string | null): string {
  const base = `${API_BASE_URL.replace(/\/+$/, '')}/avatars/${encodeURIComponent(accountId)}`
  const serverVersion = avatarVersion(accountId, avatarUrl)
  if (serverVersion !== null) versions.set(accountId, serverVersion)
  const version = serverVersion ?? versions.get(accountId)
  return version === undefined ? base : `${base}?v=${encodeURIComponent(version)}`
}

/** Remembers a server-provided version for avatar views that only have an ID. */
export function rememberAvatarUrl(accountId: string, avatarUrl: string | null): void {
  const version = avatarVersion(accountId, avatarUrl)
  if (version !== null) versions.set(accountId, version)
}

/** Records that an account's avatar changed; callers then re-render to pick it up. */
export function invalidateAvatar(accountId: string, avatarUrl?: string | null): void {
  versions.set(accountId, avatarVersion(accountId, avatarUrl) ?? String(Date.now()))
}

function avatarVersion(accountId: string, avatarUrl?: string | null): string | null {
  if (avatarUrl === undefined || avatarUrl === null || avatarUrl.length === 0) return null
  try {
    const parsed = new URL(avatarUrl, 'https://friendshub.invalid')
    if (!parsed.pathname.endsWith(`/avatars/${encodeURIComponent(accountId)}`)) return null
    const version = parsed.searchParams.get('v')
    return version !== null && /^[A-Za-z0-9-]{1,128}$/.test(version) ? version : null
  } catch {
    return null
  }
}

/** Resolves an avatar path supplied by an API response, preserving its version query. */
export function resolveAvatarUrl(avatarUrl: string | null | undefined): string | null {
  if (avatarUrl === null || avatarUrl === undefined || avatarUrl.length === 0) return null
  if (/^https?:\/\//i.test(avatarUrl)) return avatarUrl
  return `${API_BASE_URL.replace(/\/+$/, '')}${avatarUrl.startsWith('/') ? avatarUrl : `/${avatarUrl}`}`
}
