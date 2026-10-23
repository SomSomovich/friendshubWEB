import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'

export type GroupCreated = {
  conversationId: string
  title: string
  isPublic: boolean
  description: string | null
  ownerAccountId: string
  createdAt: number
}

export type PublicGroup = {
  conversationId: string
  title: string
  description: string | null
  ownerAccountId: string
  createdAt: number
  updatedAt: number
  memberCount: number
  handle: string | null
  handleNormalized: string | null
  /** Versioned API-origin path, when the group has a picture. */
  avatarUrl?: string | null
}

export type GroupRole = 'owner' | 'admin' | 'member'

export type GroupMember = {
  accountId: string
  role: GroupRole
  /** Bitmask of `PERM_*` flags; meaningless for the owner row. */
  permissions: number
  /** Per-member notification preference. */
  mutedUntil: number | null
  /** Administrative restriction on sending, independent of notification settings. */
  moderatorMutedUntil: number | null
  joinedAt: number
  groupTag: string | null
}

export type GroupBan = {
  accountId: string
  bannedByAccountId: string
  reason: string | null
  bannedAt: number
}

/**
 * The administrator permission bits (API_FRONTEND.txt §15).
 *
 * A group admin is a role plus this mask; the owner holds every bit implicitly
 * (`member_has_permission` returns true for the owner row whatever the mask says),
 * which is why the UI treats `role === 'owner'` as "all of them" rather than
 * reading a number off the member list.
 */
export const GROUP_PERM = {
  changeProfile: 1,
  manageGreetings: 2,
  deleteMessages: 4,
  banUsers: 8,
  manageInvites: 16,
  pinMessages: 32,
  manageVideoChats: 64,
  changeTags: 128,
  anonymousPost: 256,
  addAdmins: 512,
} as const

export type GroupPermission = (typeof GROUP_PERM)[keyof typeof GROUP_PERM]

/** A permission's name, which is also the key its label is looked up by. */
export type GroupPermissionName = keyof typeof GROUP_PERM

/** Every bit set — the server's `ALL_ADMIN_PERMS`. */
export const ALL_GROUP_PERMS = Object.values(GROUP_PERM).reduce((all, bit) => all | bit, 0)

/**
 * The bits in the order they are offered in the admin-rights editor.
 *
 * Named as well as valued, because the label is looked up by name and a bare
 * list of numbers would have to be mapped back to one at the call site.
 */
export const GROUP_PERMISSION_BITS: ReadonlyArray<{
  name: GroupPermissionName
  bit: GroupPermission
}> = [
  { name: 'changeProfile', bit: GROUP_PERM.changeProfile },
  { name: 'deleteMessages', bit: GROUP_PERM.deleteMessages },
  { name: 'banUsers', bit: GROUP_PERM.banUsers },
  { name: 'manageInvites', bit: GROUP_PERM.manageInvites },
  { name: 'pinMessages', bit: GROUP_PERM.pinMessages },
  { name: 'addAdmins', bit: GROUP_PERM.addAdmins },
  { name: 'manageGreetings', bit: GROUP_PERM.manageGreetings },
  { name: 'changeTags', bit: GROUP_PERM.changeTags },
  { name: 'anonymousPost', bit: GROUP_PERM.anonymousPost },
  { name: 'manageVideoChats', bit: GROUP_PERM.manageVideoChats },
]

/** Whether `mask` contains every listed bit, for a rights summary. */
export function hasPermission(mask: number, bit: GroupPermission): boolean {
  return (mask & bit) !== 0
}

export type GroupHandle = {
  handle: string
  handleNormalized: string
}

export type GroupByHandle = {
  conversationId: string
  title: string
  description: string | null
  memberCount: number
  alreadyMember: boolean
  avatarUrl?: string | null
}

export type CreateGroupInput = {
  title: string
  memberIds: string[]
  isPublic: boolean
  description: string | null
  expiresInSeconds?: number
}

export function createGroup(account: AccountAuth, input: CreateGroupInput): Promise<GroupCreated> {
  return callCoreApi<GroupCreated>('createGroup', [{
    title: input.title,
    memberIds: input.memberIds,
    isPublic: input.isPublic,
    description: input.description,
    ...(input.expiresInSeconds === undefined ? {} : { expiresInSeconds: input.expiresInSeconds }),
  }], { account })
}

export function listPublicGroups(account: AccountAuth, limit?: number): Promise<PublicGroup[]> {
  return callCoreApi<PublicGroup[]>('listPublicGroups', [{ query: { limit: limit ?? null } }], { account })
}

/** Idempotent: joining a group you are already in is not an error. */
export function joinGroup(account: AccountAuth, conversationId: string): Promise<void> {
  return callCoreApi<void>('joinGroup', [{ conversationId }], { account })
}

export function getGroupByHandle(account: AccountAuth, handle: string): Promise<GroupByHandle> {
  return callCoreApi<GroupByHandle>('getGroupByHandle', [{ handle }], { account })
}

export function listGroupMembers(
  account: AccountAuth,
  conversationId: string,
): Promise<GroupMember[]> {
  return callCoreApi<GroupMember[]>('listGroupMembers', [{ conversationId }], { account })
}

export function setGroupMemberTag(
  account: AccountAuth,
  conversationId: string,
  targetAccountId: string,
  tag: string,
): Promise<void> {
  return callCoreApi<void>('setGroupMemberTag', [{ conversationId, targetAccountId, tag }], { account })
}

export function removeGroupMemberTag(
  account: AccountAuth,
  conversationId: string,
  targetAccountId: string,
): Promise<void> {
  return callCoreApi<void>('removeGroupMemberTag', [{ conversationId, targetAccountId }], { account })
}

export function setMemberRole(
  account: AccountAuth,
  conversationId: string,
  target: { targetAccountId: string; role: 'admin' | 'member'; permissions: number },
): Promise<void> {
  return callCoreApi<void>('setMemberRole', [{
    conversationId,
    targetAccountId: target.targetAccountId,
    role: target.role,
    permissions: target.permissions,
  }], { account })
}

/** `mutedUntil = null` unmutes. */
export function muteMember(
  account: AccountAuth,
  conversationId: string,
  target: { targetAccountId: string; mutedUntil: number | null },
): Promise<void> {
  return callCoreApi<void>('muteMember', [{
    conversationId,
    targetAccountId: target.targetAccountId,
    mutedUntil: target.mutedUntil,
  }], { account })
}

export function setGroupHandle(
  account: AccountAuth,
  conversationId: string,
  handle: string,
): Promise<GroupHandle> {
  return callCoreApi<GroupHandle>('setGroupHandle', [{ conversationId, handle }], { account })
}

// ---------------------------------------------------------------------------
// Invites
//
// The subphase file list has no invites module; they live here because a group
// is where they are created *and* joined — `POST /invites/join/{token}` refuses
// channels outright (channels are joined with `subscribeChannel`). Creation also
// works for channels, which is why the endpoint takes a plain conversation id.
// ---------------------------------------------------------------------------

export type InviteKind = 'permanent' | 'one_time'

export type Invite = {
  id: string
  token: string
  kind: InviteKind
  usedCount: number
  /** `1` for a one-time invite, `null` for a permanent one. */
  maxUses: number | null
  createdAt: number
}

export function createInvite(
  account: AccountAuth,
  conversationId: string,
  kind: InviteKind,
): Promise<Invite> {
  return callCoreApi<Invite>('createInvite', [{ conversationId, kind }], { account })
}

export function listInvites(account: AccountAuth, conversationId: string): Promise<Invite[]> {
  return callCoreApi<Invite[]>('listInvites', [{ conversationId }], { account })
}

export function revokeInvite(account: AccountAuth, inviteId: string): Promise<void> {
  return callCoreApi<void>('revokeInvite', [{ inviteId }], { account })
}

/** Joins a group or channel using its invitation token. */
export function joinByInvite(account: AccountAuth, token: string): Promise<string> {
  return callCoreApi<string>('joinByInvite', [token], { account })
}


export type GroupDetail = PublicGroup & { isPublic: boolean }

export function getGroup(account: AccountAuth, conversationId: string): Promise<GroupDetail> {
  return callCoreApi<GroupDetail>('getGroup', [{ conversationId }], { account })
}

export function updateGroup(account: AccountAuth, conversationId: string,
  input: { title?: string; description?: string; isPublic?: boolean }): Promise<void> {
  return callCoreApi<void>('updateGroup', [{
    conversationId,
    title: input.title,
    description: input.description,
    isPublic: input.isPublic,
  }], { account })
}

export function deleteGroup(account: AccountAuth, conversationId: string): Promise<void> {
  return callCoreApi<void>('deleteGroup', [{ conversationId }], { account })
}

export function transferGroupOwnership(account: AccountAuth, conversationId: string, newOwnerAccountId: string): Promise<void> {
  return callCoreApi<void>('transferGroupOwnership', [{ conversationId, newOwnerAccountId }], { account })
}

export function addGroupMember(account: AccountAuth, conversationId: string, accountId: string): Promise<void> {
  return callCoreApi<void>('addGroupMember', [{ conversationId, accountId }], { account })
}

export function removeGroupMember(account: AccountAuth, conversationId: string, accountId: string): Promise<void> {
  return callCoreApi<void>('removeGroupMember', [{ conversationId, accountId }], { account })
}

/** Bans an account and removes it from the group in one operation. */
export function banGroupMember(
  account: AccountAuth,
  conversationId: string,
  accountId: string,
  reason?: string,
): Promise<void> {
  return callCoreApi<void>('banGroupMember', [{
    conversationId,
    accountId,
    ...(reason === undefined ? {} : { reason }),
  }], { account })
}

export function listGroupBans(account: AccountAuth, conversationId: string): Promise<GroupBan[]> {
  return callCoreApi<GroupBan[]>('listGroupBans', [{ conversationId }], { account })
}

export function unbanGroupMember(
  account: AccountAuth,
  conversationId: string,
  accountId: string,
): Promise<void> {
  return callCoreApi<void>('unbanGroupMember', [{ conversationId, accountId }], { account })
}
