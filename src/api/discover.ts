import type { AccountAuth } from './auth'
import { del, get, put } from './client'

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

const PROFILE_PATH = '/discover/profile'

export function getDiscoverProfile(account: AccountAuth): Promise<DiscoverProfile> {
  return get<DiscoverProfile>(PROFILE_PATH, { account })
}

/** The API uses PUT for both initial creation and full profile replacement. */
export function saveDiscoverProfile(
  account: AccountAuth,
  profile: DiscoverProfileInput,
): Promise<DiscoverProfile> {
  return put<DiscoverProfile>(PROFILE_PATH, {
    display_name: profile.displayName,
    city: profile.city,
    birth_year: profile.birthYear,
    gender: profile.gender,
    looking_for: profile.lookingFor,
    bio: profile.bio,
    interests: profile.interests,
    is_listed: profile.isListed,
  }, { account })
}

/** Hiding the profile preserves its data, as documented by DELETE. */
export function hideDiscoverProfile(account: AccountAuth): Promise<void> {
  return del<void>(PROFILE_PATH, undefined, { account })
}

export function listDiscoverProfiles(
  account: AccountAuth,
  filters: DiscoverFilters = {},
  cursor?: DiscoverCursor,
  limit = 20,
): Promise<DiscoverCard[]> {
  return get<DiscoverCard[]>('/discover', {
    account,
    query: {
      city: filters.city,
      gender: filters.gender,
      looking_for: filters.lookingFor,
      min_age: filters.minAge,
      max_age: filters.maxAge,
      interests: filters.interests === undefined ? undefined : filters.interests.join(','),
      q: filters.query,
      limit,
      before: cursor?.before,
      before_account_id: cursor?.beforeAccountId,
    },
  })
}

export function getDiscoverProfileDetails(
  account: AccountAuth,
  accountId: string,
  signal?: AbortSignal,
): Promise<DiscoverProfileDetails> {
  return get<DiscoverProfileDetails>(`/discover/${encodeURIComponent(accountId)}`, {
    account,
    ...(signal === undefined ? {} : { signal }),
  })
}
