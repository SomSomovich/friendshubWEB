import type { AccountAuth } from './auth'
import { rememberAvatarUrl } from './avatars'
import { callCoreApi } from './coreClient'

export type ProfileField = { label: string; value: string }

export type PublicProfile = {
  id: string
  userId: number
  fhNumber: string
  username: string
  avatarUrl: string | null
  customStatusText: string | null
  customStatusEmoji: string | null
  customStatusExpiresAt: number | null
  isBlockedByMe: boolean
  isContact: boolean
  profileFields: ProfileField[]
}

export type PresenceResponse = {
  accountId: string
  isOnline: boolean
  lastSeen: number | null
  customStatusText: string | null
  customStatusEmoji: string | null
  customStatusExpiresAt: number | null
  /** `false` when the target's invisibility mode hides them from this viewer. */
  visible: boolean
}

export type PresenceExceptionKind = 'always_visible' | 'always_invisible'

export type PresenceException = {
  targetAccountId: string
  kind: PresenceExceptionKind
  createdAt: number
}

export type ProfilePrivacy = {
  hideProfile: boolean
  hideFromSearch: boolean
}

export type ProfileException = {
  accountId: string
  createdAt: number
}

export function getProfilePrivacy(account: AccountAuth): Promise<ProfilePrivacy> {
  return callCoreApi<ProfilePrivacy>('getProfilePrivacy', [], { account })
}

export function setProfileHidden(account: AccountAuth, enabled: boolean): Promise<void> {
  return callCoreApi<void>('setProfileHidden', [{ enabled }], { account })
}

export function setProfileHiddenFromSearch(account: AccountAuth, enabled: boolean): Promise<void> {
  return callCoreApi<void>('setProfileHiddenFromSearch', [{ enabled }], { account })
}

export function listProfileExceptions(account: AccountAuth): Promise<ProfileException[]> {
  return callCoreApi<ProfileException[]>('listProfileExceptions', [], { account })
}

export function addProfileException(account: AccountAuth, targetAccountId: string): Promise<void> {
  return callCoreApi<void>('addProfileException', [{ accountId: targetAccountId }], { account })
}

export function removeProfileException(account: AccountAuth, targetAccountId: string): Promise<void> {
  return callCoreApi<void>('removeProfileException', [{ targetAccountId }], { account })
}

export type StatusInput = {
  text: string | null
  emoji: string | null
  /** `null` means the status never expires; `0` and negatives are rejected. */
  ttlSeconds: number | null
}

export function setUsername(account: AccountAuth, username: string): Promise<void> {
  return callCoreApi<void>('setUsername', [{ username }], { account })
}

export function setStatus(account: AccountAuth, input: StatusInput): Promise<void> {
  return callCoreApi<void>(
    'setStatus',
    [{ text: input.text, emoji: input.emoji, ttlSeconds: input.ttlSeconds }],
    { account },
  )
}

export function clearStatus(account: AccountAuth): Promise<void> {
  return callCoreApi<void>('clearStatus', [], { account })
}

export function setInvisible(account: AccountAuth, enabled: boolean): Promise<void> {
  return callCoreApi<void>('setInvisible', [{ enabled }], { account })
}

/** Whether other accounts may send this account transient nudge frames. */
export function getAllowNudges(account: AccountAuth): Promise<{ allow: boolean }> {
  return callCoreApi<{ allow: boolean }>('getAllowNudges', [], { account })
}

export function setAllowNudges(account: AccountAuth, allow: boolean): Promise<void> {
  return callCoreApi<void>('setAllowNudges', [{ allow }], { account })
}

/**
 * The stored invisibility flag.
 *
 * New in the updated API; before it, the client kept a local mirror of what it
 * had last set, because there was no way to ask.
 */
export function getInvisible(account: AccountAuth): Promise<{ enabled: boolean }> {
  return callCoreApi<{ enabled: boolean }>('getInvisible', [], { account })
}

export function listPresenceExceptions(account: AccountAuth): Promise<PresenceException[]> {
  return callCoreApi<PresenceException[]>('listPresenceExceptions', [], { account })
}

export function addPresenceException(
  account: AccountAuth,
  input: { targetAccountId: string; kind: PresenceExceptionKind },
): Promise<void> {
  return callCoreApi<void>(
    'addPresenceException',
    [{ targetAccountId: input.targetAccountId, kind: input.kind }],
    { account },
  )
}

/** Removal is a POST with a body, not a DELETE, per the API. */
export function removePresenceException(
  account: AccountAuth,
  input: { targetAccountId: string; kind: PresenceExceptionKind },
): Promise<void> {
  return callCoreApi<void>(
    'removePresenceException',
    [{ targetAccountId: input.targetAccountId, kind: input.kind }],
    { account },
  )
}

export function getAccountProfile(
  account: AccountAuth,
  targetAccountId: string,
): Promise<PublicProfile> {
  return callCoreApi<PublicProfile & { fields?: ProfileField[] }>(
    'getAccountProfile',
    [{ targetAccountId }],
    { account },
  )
    .then((profile) => {
      rememberAvatarUrl(profile.id, profile.avatarUrl)
      return {
        ...profile,
        // Older API deployments called this collection `fields`; accepting that
        // spelling keeps the public profile readable while the server rolls out
        // the documented `profile_fields` response everywhere.
        profileFields: profile.profileFields ?? profile.fields ?? [],
      }
    })
}

/** One-off presence read; live updates arrive over the WebSocket instead. */
export function getAccountPresence(
  account: AccountAuth,
  targetAccountId: string,
): Promise<PresenceResponse> {
  return callCoreApi<PresenceResponse>('getAccountPresence', [{ targetAccountId }], { account })
}

export function getProfileFields(account: AccountAuth): Promise<{ fields: ProfileField[] }> {
  return callCoreApi<{ fields: ProfileField[] }>('getProfileFields', [], { account })
}

/** Replaces the entire set, including deletion with an empty list. */
export function setProfileFields(account: AccountAuth, fields: ProfileField[]): Promise<void> {
  return callCoreApi<void>('setProfileFields', [{ fields }], { account })
}

export type DmPolicy = 'everyone' | 'contacts_only'
export type GroupAddPolicy = 'everyone' | 'nobody'
export type GroupAddException = { accountId: string; createdAt: number }

export function getDmPolicy(account: AccountAuth): Promise<{ policy: DmPolicy }> {
  return callCoreApi<{ policy: DmPolicy }>('getDmPolicy', [], { account })
}

export function setDmPolicy(account: AccountAuth, policy: DmPolicy): Promise<void> {
  return callCoreApi<void>('setDmPolicy', [{ policy }], { account })
}

export function getGroupAddPolicy(account: AccountAuth): Promise<{ policy: GroupAddPolicy }> {
  return callCoreApi<{ policy: GroupAddPolicy }>('getGroupAddPolicy', [], { account })
}

export function setGroupAddPolicy(account: AccountAuth, policy: GroupAddPolicy): Promise<void> {
  return callCoreApi<void>('setGroupAddPolicy', [{ policy }], { account })
}

export function listGroupAddExceptions(account: AccountAuth): Promise<GroupAddException[]> {
  return callCoreApi<GroupAddException[]>('listGroupAddExceptions', [], { account })
}

export function addGroupAddException(account: AccountAuth, accountId: string): Promise<void> {
  return callCoreApi<void>('addGroupAddException', [{ accountId }], { account })
}

export function removeGroupAddException(account: AccountAuth, accountId: string): Promise<void> {
  return callCoreApi<void>('removeGroupAddException', [{ accountId }], { account })
}
