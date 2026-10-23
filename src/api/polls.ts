import type { AccountAuth } from './auth'
import type { Account } from '../types'
import type { HistoryQuery } from './pagination'
import { callCoreApi } from './coreClient'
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
  return runPollMutation(account.id, conversationId, () => callCoreApi<PollItem>('createPoll', [conversationId, {
    pollType: input.pollType,
    allowsMultiple: input.allowsMultiple,
    allowsRevoting: input.allowsRevoting,
    allowsUserOptions: input.allowsUserOptions,
    ...(input.openPeriodSeconds === undefined ? {} : { openPeriodSeconds: input.openPeriodSeconds }),
    encryptedMeta: input.encryptedMeta,
    optionIds: input.optionIds,
    correctOptionId: input.correctOptionId,
  }], { account, retryOnRateLimit: false }))
}

export function listPolls(
  account: AccountAuth,
  conversationId: string,
  query: HistoryQuery = {},
): Promise<PollItem[]> {
  return callCoreApi<PollItem[]>('listPolls', [{
    conversationId,
    before: query.before,
    beforeId: query.beforeId,
    limit: query.limit,
  }], { account })
}

export function getPoll(account: AccountAuth, pollId: string): Promise<PollItem> {
  return callCoreApi<PollItem>('getPoll', [{ pollId }], { account })
}

export function votePoll(account: PollMutationAccount, conversationId: string, pollId: string, optionIds: string[]): Promise<PollItem> {
  return runPollMutation(account.id, conversationId, () => callCoreApi<PollItem>(
    'votePoll', [{ pollId, optionIds }], { account, retryOnRateLimit: false },
  ))
}

export function stopPoll(account: PollMutationAccount, conversationId: string, pollId: string): Promise<void> {
  return runPollMutation(account.id, conversationId, () => callCoreApi<void>(
    'stopPoll', [{ pollId }], { account, retryOnRateLimit: false },
  ))
}

export function deletePoll(account: PollMutationAccount, conversationId: string, pollId: string): Promise<void> {
  return runPollMutation(account.id, conversationId, () => callCoreApi<void>(
    'deletePoll', [{ pollId }], { account, retryOnRateLimit: false },
  ))
}

export function addPollOption(
  account: PollMutationAccount,
  conversationId: string,
  pollId: string,
  optionId: string,
  encryptedMeta: string,
): Promise<void> {
  return runPollMutation(account.id, conversationId, () => callCoreApi<void>(
    'addPollOption', [{ pollId, optionId, encryptedMeta }], { account, retryOnRateLimit: false },
  ))
}

export function deletePollOption(account: PollMutationAccount, conversationId: string, pollId: string, optionId: string): Promise<void> {
  return runPollMutation(account.id, conversationId, () => callCoreApi<void>(
    'deletePollOption', [{ pollId, optionId }], { account, retryOnRateLimit: false },
  ))
}
