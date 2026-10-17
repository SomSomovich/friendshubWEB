import { useCallback, useEffect, useRef, useState } from 'react'
import {
  addPollOption,
  deletePoll,
  deletePollOption,
  listPolls,
  stopPoll,
  votePoll,
  type PollItem,
  type PollMetadata,
} from '../api/polls'
import { createConversationPoll, decryptPollMetadata, encryptPollOption, type CreatedPoll } from '../crypto/pollCrypto'
import { runReceiveWork } from '../crypto/receiveQueue'
import type { MessageRecord } from '../storage/db'
import type { Account } from '../types'
import { getActiveClientOrNull } from '../ws/activeClient'
import { describeCause } from '../utils/errors'
import { applyPollAggregate, parsePollMetadata, parsePollOptionText } from '../utils/polls'
import { uuidV7 } from '../utils/uuid'
import { nowSeconds } from '../utils/time'

export type PollView = {
  item: PollItem
  metadata: PollMetadata | null
  extraTexts: Record<string, string | null>
}

type PollDraftSettings = {
  pollType: 'regular' | 'quiz'
  allowsMultiple: boolean
  allowsRevoting: boolean
  allowsUserOptions: boolean
  openPeriodSeconds?: number
  correctOptionId: string | null
}

const POLL_PAGE_SIZE = 100

export function useConversationPolls(
  account: Account,
  conversationId: string,
  enabled: boolean,
  messages: MessageRecord[] = [],
) {
  const [polls, setPolls] = useState<PollView[]>([])
  const [loading, setLoading] = useState(enabled)
  const [error, setError] = useState<string | null>(null)
  const pollsRef = useRef(polls)
  const fallbackMessages = useRef(messages)
  const mounted = useRef(true)

  useEffect(() => { pollsRef.current = polls }, [polls])
  useEffect(() => { fallbackMessages.current = messages }, [messages])
  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])

  const hydrate = useCallback(async (item: PollItem, retainedMetadata?: PollMetadata | null): Promise<PollView> => {
    let metadata = retainedMetadata ?? null
    const envelopeCopy = fallbackMessages.current.find((message) => message.pollData?.pollId === item.id)?.pollData
    if (metadata === null && envelopeCopy !== undefined) {
      metadata = {
        title: envelopeCopy.title,
        description: envelopeCopy.description,
        options: envelopeCopy.options,
      }
    }
    if (metadata === null && typeof item.creatorAccountId === 'string' && typeof item.creatorDeviceNumber === 'number') {
      try {
        metadata = parsePollMetadata(await decryptPollMetadata(
          account,
          item.creatorAccountId,
          item.creatorDeviceNumber,
          item.encryptedMeta,
        ))
      } catch (cause) {
        console.warn('[polls] could not decrypt poll metadata', cause)
      }
    }

    const extraTexts: Record<string, string | null> = {}
    for (const option of item.extraOptions ?? []) {
      extraTexts[option.optionId] = null
      if (typeof option.proposedByAccountId !== 'string' || typeof option.proposedByDeviceNumber !== 'number') continue
      try {
        const value = await decryptPollMetadata(
          account,
          option.proposedByAccountId,
          option.proposedByDeviceNumber,
          option.encryptedMeta,
        )
        extraTexts[option.optionId] = parsePollOptionText(value)
      } catch (cause) {
        console.warn('[polls] could not decrypt a proposed option', cause)
      }
    }
    return { item, metadata, extraTexts }
  }, [account])

  const fetchPolls = useCallback(async () => {
    if (!enabled) return []
    const rows = await listPolls(account, conversationId, { limit: POLL_PAGE_SIZE })
    return runReceiveWork(account.id, async () => {
      const result: PollView[] = []
      for (const item of rows) result.push(await hydrate(item))
      return result.sort((left, right) => left.item.createdAt - right.item.createdAt)
    })
  }, [account, conversationId, enabled, hydrate])

  const reload = useCallback(async () => {
    if (!enabled) return
    setLoading(true)
    setError(null)
    try {
      const hydrated = await fetchPolls()
      if (mounted.current) setPolls(hydrated)
    } catch (cause) {
      if (mounted.current) setError(describeCause(cause))
    } finally {
      if (mounted.current) setLoading(false)
    }
  }, [enabled, fetchPolls])

  useEffect(() => {
    if (!enabled) return
    let cancelled = false
    void (async () => {
      setLoading(true)
      setError(null)
      try {
        const hydrated = await fetchPolls()
        if (!cancelled) setPolls(hydrated)
      } catch (cause) {
        if (!cancelled) setError(describeCause(cause))
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [enabled, fetchPolls])

  useEffect(() => {
    if (!enabled) return
    const client = getActiveClientOrNull()
    if (client === null) return
    const detachUpdated = client.on('pollUpdated', (event) => {
      if (event.conversationId !== conversationId) return
      const existing = pollsRef.current.find((poll) => poll.item.id === event.pollId)
      if (existing === undefined) {
        // PollUpdated omits the poll's encrypted metadata and creation settings.
        // A newly observed poll ID needs the conversation list endpoint once.
        void reload()
        return
      }
      const updated = applyPollAggregate(existing.item, event)
      void runReceiveWork(account.id, () => hydrate(updated, existing.metadata))
        .then((next) => {
          if (mounted.current) setPolls((current) => current.map((poll) => poll.item.id === event.pollId ? next : poll))
        })
        .catch((cause: unknown) => console.warn('[polls] could not apply an update', cause))
    })
    const detachDeleted = client.on('pollDeleted', (event) => {
      if (event.conversationId === conversationId) {
        setPolls((current) => current.filter((poll) => poll.item.id !== event.pollId))
      }
    })
    return () => { detachUpdated(); detachDeleted() }
  }, [account.id, conversationId, enabled, hydrate, reload])

  useEffect(() => {
    const availableCopies = new Set(messages.flatMap((message) => message.pollData ? [message.pollData.pollId] : []))
    const missing = pollsRef.current.filter((poll) => poll.metadata === null && availableCopies.has(poll.item.id))
    if (missing.length === 0) return
    void runReceiveWork(account.id, async () => {
      const recovered: PollView[] = []
      for (const poll of missing) recovered.push(await hydrate(poll.item))
      return recovered
    }).then((recovered) => {
      if (!mounted.current) return
      setPolls((current) => current.map((poll) => recovered.find((entry) => entry.item.id === poll.item.id) ?? poll))
    }).catch((cause: unknown) => console.warn('[polls] could not use poll data from the envelope', cause))
  }, [account.id, hydrate, messages])

  const create = useCallback(async (metadata: PollMetadata, settings: PollDraftSettings): Promise<CreatedPoll> => {
    const created = await createConversationPoll(account, conversationId, metadata, settings)
    const view: PollView = { item: created.item, metadata, extraTexts: {} }
    setPolls((current) => [...current.filter((poll) => poll.item.id !== created.item.id), view]
      .sort((left, right) => left.item.createdAt - right.item.createdAt))
    return created
  }, [account, conversationId])

  const vote = useCallback(async (pollId: string, optionIds: string[]) => {
    const current = pollsRef.current.find((poll) => poll.item.id === pollId)
    const item = await votePoll(account, pollId, optionIds)
    const next = await runReceiveWork(account.id, () => hydrate(item, current?.metadata))
    setPolls((all) => all.map((poll) => poll.item.id === pollId ? next : poll))
  }, [account, hydrate])

  const proposeOption = useCallback(async (pollId: string, text: string) => {
    const encryptedMeta = await encryptPollOption(account, conversationId, text)
    const optionId = uuidV7().replaceAll('-', '')
    await addPollOption(account, pollId, optionId, encryptedMeta)
    setPolls((current) => current.map((view) => {
      if (view.item.id !== pollId) return view
      if (view.item.extraOptions?.some((option) => option.optionId === optionId)) return view
      return {
        ...view,
        item: {
          ...view.item,
          counts: [...view.item.counts.filter((count) => count.optionId !== optionId), { optionId, count: 0 }],
          extraOptions: [...(view.item.extraOptions ?? []).filter((option) => option.optionId !== optionId), {
            optionId,
            encryptedMeta,
            proposedByAccountId: account.id,
            proposedByDeviceNumber: account.deviceNumber,
            createdAt: nowSeconds(),
          }],
        },
        extraTexts: { ...view.extraTexts, [optionId]: text },
      }
    }))
  }, [account, conversationId])

  const removeOption = useCallback(async (pollId: string, optionId: string) => {
    await deletePollOption(account, pollId, optionId)
    setPolls((current) => current.map((view) => view.item.id !== pollId ? view : ({
      ...view,
      item: {
        ...view.item,
        counts: view.item.counts.filter((count) => count.optionId !== optionId),
        extraOptions: (view.item.extraOptions ?? []).filter((option) => option.optionId !== optionId),
        myVotes: view.item.myVotes.filter((id) => id !== optionId),
      },
      extraTexts: Object.fromEntries(Object.entries(view.extraTexts).filter(([id]) => id !== optionId)),
    })))
  }, [account])

  const stop = useCallback(async (pollId: string) => {
    await stopPoll(account, pollId)
    setPolls((current) => current.map((view) => view.item.id === pollId ? {
      ...view,
      item: { ...view.item, closedAt: nowSeconds() },
    } : view))
  }, [account])

  const remove = useCallback(async (pollId: string) => {
    await deletePoll(account, pollId)
    setPolls((current) => current.filter((poll) => poll.item.id !== pollId))
  }, [account])

  return {
    polls: enabled ? polls : [],
    loading: enabled ? loading : false,
    error: enabled ? error : null,
    reload, create, vote, proposeOption, removeOption, stop, remove,
  }
}
