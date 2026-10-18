import { useCallback, useEffect, useRef, useState } from 'react'
import { useStore } from 'zustand'
import { requireAccountStore } from '../state/accountRegistry'
import type { MessageRecord } from '../storage/db'
import { getMessageByMessageId } from '../storage/messages'
import { listVisiblePinned } from '../storage/pinned'
import { refreshPins } from '../state/pins'
import type { Account } from '../types'

/**
 * The pinned messages of one conversation.
 *
 * Pins are their own store rather than a flag on the message window: a pin made
 * last week would fall out of the loaded page and vanish from the banner, which
 * is the one thing the banner exists to prevent. The message behind each pin is
 * read back individually, and a pin whose message is gone is dropped.
 */

export type PinnedMessages = {
  pins: MessageRecord[]
  /** Which pin is on screen. */
  index: number
  setIndex: (index: number) => void
  /** Reloads the pin list after a local or global pin operation. */
  refresh: () => Promise<void>
}

async function readPinnedMessages(accountId: string, conversationId: string): Promise<MessageRecord[]> {
  const records = await listVisiblePinned(accountId, conversationId)
  const messages = await Promise.all(
    records.map((record) => getMessageByMessageId(accountId, conversationId, record.messageId)),
  )
  return messages.filter((message): message is MessageRecord => message !== null)
}

export function usePins(account: Account, conversationId: string): PinnedMessages {
  const store = requireAccountStore(account.id)
  // Republished whenever a message is written, which is also when a pin can
  // appear or disappear.
  const messagesVersion = useStore(store, (state) => state.messagesVersion)

  const [pins, setPins] = useState<MessageRecord[]>([])
  const [index, setIndex] = useState(0)

  /** The conversation whose pins are already in the cache. */
  const syncedRef = useRef<string | null>(null)

  const refresh = useCallback(async () => {
    try {
      setPins(await readPinnedMessages(account.id, conversationId))
    } catch (error) {
      console.warn('[pins] the local pin list could not be read', error)
    }
  }, [account.id, conversationId])

  // Reading the cache is what every render needs; asking the server is worth one
  // round trip per conversation, not one per message.
  useEffect(() => {
    let cancelled = false

    void (async () => {
      if (syncedRef.current !== conversationId) {
        await refreshPins(account, conversationId).catch((error: unknown) => {
          // The cache is still worth showing; the next open tries again.
          console.warn('[pins] the server list could not be read', error)
        })
        syncedRef.current = conversationId
      }

      const messages = await readPinnedMessages(account.id, conversationId)
      if (!cancelled) {
        setPins(messages)
      }
    })().catch((error: unknown) => {
      console.warn('[pins] the local pin list could not be read', error)
    })

    return () => {
      cancelled = true
    }
  }, [account, account.id, conversationId, messagesVersion])

  // A banner pointing past the end of a shorter list would render nothing at all.
  const safeIndex = pins.length === 0 ? 0 : Math.min(index, pins.length - 1)

  return { pins, index: safeIndex, setIndex, refresh }
}
