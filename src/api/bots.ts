import type { AccountAuth } from './auth'
import type { HistoryQuery } from './pagination'
import { del, get, post } from './client'

/**
 * Talking to a bot (API_FRONTEND.txt §19).
 *
 * A bot is not an account: it has no FH number, it does not appear in the
 * conversation list, and `POST /conversations/direct` cannot start a chat with
 * one. Its thread is its own thing, with its own history and its own send — which
 * is why this module exists separately from `conversations.ts` rather than being
 * folded into it.
 */

export type BotInfo = {
  botId: string
  ownerAccountId: string
  handle: string
  createdAt: number
}

/** A bot this account owns; the token is never returned, only its prefix. */
export type OwnedBot = {
  botId: string
  handle: string
  tokenPrefix: string
  createdAt: number
  hasWebhook: boolean
}

export type BotMessage = {
  id: string
  botId: string
  senderAccountId: string
  /** Which way it went; the history contains both. */
  direction: 'to_bot' | 'from_bot'
  text: string
  replyToId: string | null
  /** Opaque JSON markup; currently the API defines inline keyboards. */
  replyMarkup: string | null
  isDeleted: boolean
  createdAt: number
  /** Present for messages edited through the live bot-message event. */
  editedAt?: number | null
  /** Present for messages deleted through the live bot-message event. */
  deletedAt?: number | null
}

export function getBotInfo(account: AccountAuth, botId: string): Promise<BotInfo> {
  return get<BotInfo>(`/bots/${encodeURIComponent(botId)}/info`, { account })
}

/**
 * Every bot this account owns — the only source of bot ids.
 *
 * A channel's member list names its bots by id, and a bot has no FH number and
 * no entry in the conversation list, so this is what turns one into something
 * readable, and what the "add a bot to the channel" picker offers.
 */
export function listOwnedBots(account: AccountAuth): Promise<OwnedBot[]> {
  return get<OwnedBot[]>('/user/bots', { account })
}

/** Newest first; continue with the last row's createdAt and id. */
export function listBotMessages(account: AccountAuth, botId: string,
  query: HistoryQuery = {}): Promise<BotMessage[]> {
  return get<BotMessage[]>(`/bots/${encodeURIComponent(botId)}/messages`, {
    account, query: { before: query.before, before_id: query.beforeId, limit: query.limit },
  })
}

/** @returns the stored message, which is what the thread appends. */
export function sendBotMessage(
  account: AccountAuth,
  botId: string,
  input: { text: string; replyToMessageId?: string | null },
): Promise<BotMessage> {
  return post<BotMessage>(
    `/bots/${encodeURIComponent(botId)}/messages`,
    { text: input.text, reply_to_message_id: input.replyToMessageId ?? null },
    { account },
  )
}

export type ManagedBot = { id: string; tokenPrefix: string; createdAt: number; updatedAt: number; handle: string | null }
export type BotCredential = { botId: string; token: string; tokenPrefix: string }

export function listBots(account: AccountAuth): Promise<ManagedBot[]> {
  return get('/bots', { account })
}
export function createBot(account: AccountAuth): Promise<BotCredential> {
  return post('/bots', undefined, { account })
}
export function setBotHandle(account: AccountAuth, botId: string, handle: string): Promise<{ handle: string; handleNormalized: string }> {
  return post(`/bots/${encodeURIComponent(botId)}/profile`, { handle }, { account })
}
export function rotateBotToken(account: AccountAuth, botId: string): Promise<{ token: string }> {
  return post(`/bots/${encodeURIComponent(botId)}/rotate-token`, undefined, { account })
}
export function deleteBot(account: AccountAuth, botId: string): Promise<void> {
  return del(`/bots/${encodeURIComponent(botId)}`, undefined, { account })
}

export {
  answerBotCallbackQuery,
  getBotUpdates,
  pollBotUpdates,
  type AnswerBotCallbackQueryInput,
  type BotApiCallbackUpdateData,
  type BotApiMessageUpdateData,
  type BotApiUpdate,
  type BotUpdatesResponse,
} from './botApi'
