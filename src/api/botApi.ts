import { API_BASE_URL, get, post } from './client'

const BOT_API_BASE_URL = API_BASE_URL.replace(/\/api\/v1\/?$/u, '/api/bot/v1')

export type BotApiMessageUpdateData = {
  messageId: string
  botId: string
  accountId: string
  text: string
  replyToMessageId: string | null
  createdAt: number
}

export type BotApiCallbackUpdateData = {
  callbackQueryId: string
  messageId: string
  accountId: string
  data: string
  createdAt: number
}

export type BotApiUpdate =
  | { updateId: number; updateType: 'message' | 'edited_message'; data: BotApiMessageUpdateData; createdAt?: number }
  | { updateId: number; updateType: 'callback_query'; data: BotApiCallbackUpdateData; createdAt?: number }

export type BotUpdatesResponse = { updates: BotApiUpdate[] }

/**
 * Reads queued updates using the bot token. `offset` is the last update_id
 * already handled; the server returns rows with IDs greater than that value.
 */
export function getBotUpdates(
  token: string,
  input: { offset?: number; limit?: number; timeout?: number; signal?: AbortSignal } = {},
): Promise<BotUpdatesResponse> {
  const timeout = Math.max(0, Math.min(60, Math.trunc(input.timeout ?? 60)))
  const limit = Math.max(1, Math.min(500, Math.trunc(input.limit ?? 100)))
  return get<BotUpdatesResponse>('/getUpdates', {
    token,
    baseUrl: BOT_API_BASE_URL,
    cache: 'no-store',
    query: { offset: input.offset ?? 0, limit, timeout },
    signal: input.signal,
    timeoutMs: (timeout + 5) * 1000,
  })
}

/**
 * Long polls in order and advances to each successfully handled update_id
 * exactly as returned. It deliberately does not add one to the cursor.
 */
export async function pollBotUpdates(
  token: string,
  onUpdate: (update: BotApiUpdate) => void | Promise<void>,
  options: {
    offset?: number
    limit?: number
    timeout?: number
    signal?: AbortSignal
    onOffset?: (lastHandledUpdateId: number) => void
  } = {},
): Promise<number> {
  let offset = options.offset ?? 0
  while (!options.signal?.aborted) {
    let response: BotUpdatesResponse
    try {
      response = await getBotUpdates(token, {
        offset,
        limit: options.limit,
        timeout: options.timeout,
        signal: options.signal,
      })
    } catch (cause) {
      if (options.signal?.aborted) return offset
      throw cause
    }
    for (const update of response.updates) {
      if (options.signal?.aborted) return offset
      await onUpdate(update)
      offset = Math.max(offset, update.updateId)
      options.onOffset?.(offset)
    }
  }
  return offset
}

export type AnswerBotCallbackQueryInput = {
  callbackQueryId: string
  accountId: string
  messageId: string
  text?: string
  showAlert?: boolean
}

/** All three identifiers are required because the server binds the answer to its source callback. */
export function answerBotCallbackQuery(token: string, input: AnswerBotCallbackQueryInput): Promise<void> {
  return post<void>('/answerCallbackQuery', {
    callback_query_id: input.callbackQueryId,
    account_id: input.accountId,
    message_id: input.messageId,
    ...(input.text === undefined ? {} : { text: input.text }),
    ...(input.showAlert === undefined ? {} : { show_alert: input.showAlert }),
  }, { token, baseUrl: BOT_API_BASE_URL })
}
