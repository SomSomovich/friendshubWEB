import { callCoreApi } from './coreClient'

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
  return callCoreApi<BotUpdatesResponse>('getBotUpdates', [token, input])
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
  return callCoreApi<number>(
    'pollBotUpdates',
    [
      token,
      {
        offset: options.offset ?? 0,
        limit: options.limit,
        timeout: options.timeout,
        signal: options.signal,
      },
      onUpdate,
      options.onOffset,
    ],
  )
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
  return callCoreApi<void>('answerBotCallbackQuery', [token, input])
}
