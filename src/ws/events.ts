import type { Envelope } from '../types'

/**
 * Events a `WsClient` emits. Separate from the client so the crypto and state
 * layers can type their handlers without importing the connection class (and
 * without a circular import).
 */

export type PresenceEvent = {
  accountId: string
  isOnline: boolean
  lastSeen: number | null
  customStatusText: string | null
  customStatusEmoji: string | null
  customStatusExpiresAt: number | null
}

/**
 * Somebody's read marker moved.
 *
 * Sent only when it actually advances, so a repeat of a conversation already
 * caught up with produces nothing.
 */
export type ReadReceiptEvent = {
  conversationId: string
  accountId: string
  lastReadAt: number
}

/** Somebody is typing. Nothing is stored, and nothing says when they stop. */
export type TypingEvent = {
  conversationId: string
  accountId: string
}

export type BotMessageEvent = {
  messageId: string
  botId: string
  accountId: string
  text: string
  replyToMessageId: string | null
  replyMarkup: string | null
  createdAt: number
}

export type BotMessageEditedEvent = {
  messageId: string
  text: string
  replyMarkup: string | null
  editedAt: number
}

export type BotMessageDeletedEvent = {
  messageId: string
  deletedAt: number
}

export type ChannelPostEvent = {
  postId: string
  channelId: string
  authorType: string
  authorId: string
  text: string
  attachmentIds: string[]
  replyToPostId: string | null
  createdAt: number
}

export type ConversationUpdatedEvent = {
  conversationId: string; title: string | null; description: string | null
  isPublic: boolean | null; membersChanged: boolean
}
export type HistoryRequestEvent = { fromDeviceNumber: number; conversationIds: string[] }

export type NudgeEvent = { conversationId: string; fromAccountId: string }
export type ScheduledCreatedEvent = {
  envelopeId: string
  conversationId: string | null
  sendAt: number
}

export type PollAggregateEvent = {
  pollId: string
  conversationId: string
  revision: number
  counts: { optionId: string; count: number }[]
  totalVoters: number
  closedAt: number | null
  correctOptionId: string | null
  extraOptions: {
    optionId: string
    encryptedMeta: string
    proposedByAccountId: string | null
    proposedByDeviceNumber: number | null
    createdAt: number
  }[]
  deletedOptionIds: string[]
}

export type PollDeletedEvent = { pollId: string; conversationId: string }

export type WsClientEvents = {
  conversationUpdated: ConversationUpdatedEvent
  historyRequest: HistoryRequestEvent
  nudge: NudgeEvent
  nudgeResult: { delivered: boolean }
  conversationExpired: { conversationId: string }
  scheduledCreated: ScheduledCreatedEvent
  scheduledCancelled: { envelopeId: string }
  foldersUpdated: { accountId: string }
  /** Emitted on the first handshake and again after every reconnect. */
  connected: {
    sessionId: string
    accountId: string
    deviceNumber: number
    serverTimestamp: number
  }
  disconnected: {
    reason: string
    /** False when the client is already scheduling a reconnect. */
    final: boolean
  }
  /** A non-fatal error frame from the server. */
  error: {
    code: string
    message: string
    fatal: boolean
    reference: string | null
  }
  /**
   * A fatal error frame: the server will close the connection and the client
   * stops reconnecting. The session has to be re-established from scratch.
   */
  fatal: {
    code: string
    message: string
  }
  delivery: {
    envelopes: Envelope[]
  }
  receipt: {
    envelopeIds: string[]
    /**
     * The server's stamp for each id, in the same order — every envelope of one
     * upload shares one value. It is what a read marker is compared against,
     * because the client's own clock may disagree with the server's.
     */
    serverTimestamps: number[]
  }
  presence: PresenceEvent
  typing: TypingEvent
  readReceipt: ReadReceiptEvent
  botMessage: BotMessageEvent
  botMessageEdited: BotMessageEditedEvent
  botMessageDeleted: BotMessageDeletedEvent
  channelPost: ChannelPostEvent
  pollUpdated: PollAggregateEvent
  pollDeleted: PollDeletedEvent
}
