import type { AccountAuth } from './auth'
import { rememberAvatarUrl } from './avatars'
import { callCoreApi } from './coreClient'

export type AccountSummary = {
  accountId: string; userId: number; fhNumber: string; username: string
  avatarUrl: string | null; customStatusText: string | null
  customStatusEmoji: string | null; customStatusExpiresAt: number | null
}

/** Each request respects the 200-ID cap; omitted/deleted accounts stay absent. */
export async function getAccountsBatch(account: AccountAuth, accountIds: string[]): Promise<AccountSummary[]> {
  const profiles = await callCoreApi<AccountSummary[]>('getAccountsBatch', [accountIds], { account })
  for (const profile of profiles) rememberAvatarUrl(profile.accountId, profile.avatarUrl)
  return profiles
}
