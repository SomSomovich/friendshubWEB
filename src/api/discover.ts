import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'

export type DiscoverGender = 'male' | 'female' | 'other' | 'unspecified'
export type DiscoverGenderFilter = Exclude<DiscoverGender, 'unspecified'>
export type DiscoverLookingFor = 'friendship' | 'relationship' | 'chat' | 'all'

export type DiscoverProfile = {
  accountId: string
  displayName: string
  city: string
  birthYear: number
  gender: DiscoverGender
  lookingFor: DiscoverLookingFor
  bio: string | null
  interests: string[]
  isListed: boolean
  updatedAt: number
}

export type DiscoverCard = Omit<DiscoverProfile, 'accountId' | 'birthYear' | 'isListed'> & {
  accountId: string
  birthYear: number
  age: number
}

export type DiscoverProfileDetails = DiscoverCard & {
  avatarUrl: string | null
  fhNumber: string
}

export type DiscoverProfileInput = Omit<DiscoverProfile, 'accountId' | 'updatedAt'>

export type DiscoverFilters = {
  city?: string
  gender?: DiscoverGenderFilter
  lookingFor?: DiscoverLookingFor
  minAge?: number
  maxAge?: number
  interests?: string[]
  query?: string
}

export type DiscoverCursor = {
  before: number
  beforeAccountId: string
}

export function getDiscoverProfile(account: AccountAuth): Promise<DiscoverProfile> {
  return callCoreApi<DiscoverProfile>('getDiscoverProfile', [], { account })
}

/** The API uses PUT for both initial creation and full profile replacement. */
export function saveDiscoverProfile(
  account: AccountAuth,
  profile: DiscoverProfileInput,
): Promise<DiscoverProfile> {
  return callCoreApi<DiscoverProfile>('saveDiscoverProfile', [{
    displayName: profile.displayName,
    city: profile.city,
    birthYear: profile.birthYear,
    gender: profile.gender,
    lookingFor: profile.lookingFor,
    bio: profile.bio,
    interests: profile.interests,
    isListed: profile.isListed,
  }], { account })
}

/** Hiding the profile preserves its data, as documented by DELETE. */
export function hideDiscoverProfile(account: AccountAuth): Promise<void> {
  return callCoreApi<void>('hideDiscoverProfile', [], { account })
}

export function listDiscoverProfiles(
  account: AccountAuth,
  filters: DiscoverFilters = {},
  cursor?: DiscoverCursor,
  limit = 20,
): Promise<DiscoverCard[]> {
  return callCoreApi<DiscoverCard[]>('listDiscoverProfiles', [{ filters, cursor, limit }], { account })
}

export function getDiscoverProfileDetails(
  account: AccountAuth,
  accountId: string,
  signal?: AbortSignal,
): Promise<DiscoverProfileDetails> {
  return callCoreApi<DiscoverProfileDetails>(
    'getDiscoverProfileDetails',
    [{ accountId }],
    { account, ...(signal === undefined ? {} : { signal }) },
  )
}
