import type { AccountAuth } from './auth'
import type { Account } from '../types'
import type { HistoryQuery } from './pagination'
import { del, get, post } from './client'
import { runPollMutation } from './pollRateLimit'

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
  revision: number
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
  /** Option ids removed by the creator, including base options in encrypted_meta. */
  deletedOptionIds: string[]
}

type PollMutationAccount = AccountAuth & Pick<Account, 'id'>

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
  account: PollMutationAccount,
  conversationId: string,
  input: CreatePollInput,
): Promise<PollItem> {
  return runPollMutation(account.id, conversationId, () => post<PollItem>(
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
    { account, retryOnRateLimit: false },
  ))
}

export function listPolls(
  account: AccountAuth,
  conversationId: string,
  query: HistoryQuery = {},
): Promise<PollItem[]> {
  return get<PollItem[]>(`/conversations/${encodeURIComponent(conversationId)}/polls`, {
    account,
    query: { before: query.before, before_id: query.beforeId, limit: query.limit },
  })
}

export function getPoll(account: AccountAuth, pollId: string): Promise<PollItem> {
  return get<PollItem>(`/polls/${encodeURIComponent(pollId)}`, { account })
}

export function votePoll(account: PollMutationAccount, conversationId: string, pollId: string, optionIds: string[]): Promise<PollItem> {
  return runPollMutation(account.id, conversationId, () => post<PollItem>(
    `/polls/${encodeURIComponent(pollId)}/vote`, { option_ids: optionIds }, { account, retryOnRateLimit: false },
  ))
}

export function stopPoll(account: PollMutationAccount, conversationId: string, pollId: string): Promise<void> {
  return runPollMutation(account.id, conversationId, () => post<void>(
    `/polls/${encodeURIComponent(pollId)}/stop`, undefined, { account, retryOnRateLimit: false },
  ))
}

export function deletePoll(account: PollMutationAccount, conversationId: string, pollId: string): Promise<void> {
  return runPollMutation(account.id, conversationId, () => del<void>(
    `/polls/${encodeURIComponent(pollId)}`, undefined, { account, retryOnRateLimit: false },
  ))
}

export function addPollOption(
  account: PollMutationAccount,
  conversationId: string,
  pollId: string,
  optionId: string,
  encryptedMeta: string,
): Promise<void> {
  return runPollMutation(account.id, conversationId, () => post<void>(
    `/polls/${encodeURIComponent(pollId)}/options`,
    { option_id: optionId, encrypted_meta: encryptedMeta },
    { account, retryOnRateLimit: false },
  ))
}

export function deletePollOption(account: PollMutationAccount, conversationId: string, pollId: string, optionId: string): Promise<void> {
  return runPollMutation(account.id, conversationId, () => del<void>(
    `/polls/${encodeURIComponent(pollId)}/options/${encodeURIComponent(optionId)}`,
    undefined,
    { account, retryOnRateLimit: false },
  ))
}
