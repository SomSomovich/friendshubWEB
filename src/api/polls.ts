import type { AccountAuth } from './auth'
import { del, get, post } from './client'

export type PollType = 'regular' | 'quiz'

export type PollMetadata = {
  title: string
  description: string
  options: { id: string; text: string }[]
}

export type PollCount = {
  optionId: string
  count: number
}

export type PollExtraOption = {
  optionId: string
  encryptedMeta: string
  proposedByAccountId: string | null
  proposedByDeviceNumber: number | null
  createdAt: number
}

export type PollItem = {
  id: string
  conversationId: string
  creatorAccountId: string | null
  creatorDeviceNumber: number | null
  pollType: PollType
  allowsMultiple: boolean
  allowsRevoting: boolean
  allowsUserOptions: boolean
  encryptedMeta: string
  closesAt: number | null
  closedAt: number | null
  createdAt: number
  counts: PollCount[]
  totalVoters: number
  myVotes: string[]
  /** Only present after voting or when the poll has closed. */
  correctOptionId?: string | null
  extraOptions: PollExtraOption[]
}

export type CreatePollInput = {
  pollType: PollType
  allowsMultiple: boolean
  allowsRevoting: boolean
  allowsUserOptions: boolean
  openPeriodSeconds?: number
  encryptedMeta: string
  optionIds: string[]
  correctOptionId: string | null
}

export function createPoll(
  account: AccountAuth,
  conversationId: string,
  input: CreatePollInput,
): Promise<PollItem> {
  return post<PollItem>(
    `/conversations/${encodeURIComponent(conversationId)}/polls`,
    {
      poll_type: input.pollType,
      allows_multiple: input.allowsMultiple,
      allows_revoting: input.allowsRevoting,
      allows_user_options: input.allowsUserOptions,
      ...(input.openPeriodSeconds === undefined ? {} : { open_period_seconds: input.openPeriodSeconds }),
      encrypted_meta: input.encryptedMeta,
      option_ids: input.optionIds,
      correct_option_id: input.correctOptionId,
    },
    { account },
  )
}

export function listPolls(
  account: AccountAuth,
  conversationId: string,
  query: { before?: number; limit?: number } = {},
): Promise<PollItem[]> {
  return get<PollItem[]>(`/conversations/${encodeURIComponent(conversationId)}/polls`, {
    account,
    query: { before: query.before, limit: query.limit },
  })
}

export function getPoll(account: AccountAuth, pollId: string): Promise<PollItem> {
  return get<PollItem>(`/polls/${encodeURIComponent(pollId)}`, { account })
}

export function votePoll(account: AccountAuth, pollId: string, optionIds: string[]): Promise<PollItem> {
  return post<PollItem>(`/polls/${encodeURIComponent(pollId)}/vote`, { option_ids: optionIds }, { account })
}

export function stopPoll(account: AccountAuth, pollId: string): Promise<void> {
  return post<void>(`/polls/${encodeURIComponent(pollId)}/stop`, undefined, { account })
}

export function deletePoll(account: AccountAuth, pollId: string): Promise<void> {
  return del<void>(`/polls/${encodeURIComponent(pollId)}`, undefined, { account })
}

export function addPollOption(
  account: AccountAuth,
  pollId: string,
  optionId: string,
  encryptedMeta: string,
): Promise<void> {
  return post<void>(
    `/polls/${encodeURIComponent(pollId)}/options`,
    { option_id: optionId, encrypted_meta: encryptedMeta },
    { account },
  )
}

export function deletePollOption(account: AccountAuth, pollId: string, optionId: string): Promise<void> {
  return del<void>(
    `/polls/${encodeURIComponent(pollId)}/options/${encodeURIComponent(optionId)}`,
    undefined,
    { account },
  )
}
