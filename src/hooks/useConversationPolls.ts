import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type Dispatch,
  type MutableRefObject,
  type SetStateAction,
} from 'react'
import {
  addPollOption,
  deletePoll,
  deletePollOption,
  getPoll,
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
import { getActiveClientOrNull, subscribeActiveClient } from '../ws/activeClient'
import { describeCause } from '../utils/errors'
import { applyPollAggregate, parsePollMetadata, parsePollOptionText } from '../utils/polls'
import { uuidV7 } from '../utils/uuid'
import { nowSeconds } from '../utils/time'
import type { HistoryCursor } from '../api/pagination'
import { getPollOptionText, savePollOptionText } from '../storage/pollOptionTexts'
import { getPollMetadata, savePollMetadata } from '../storage/pollMetadata'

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

type PollPage = { polls: PollView[]; cursor: HistoryCursor | null; hasOlder: boolean }

function updatePollViews(
  currentRef: MutableRefObject<PollView[]>,
  setPolls: Dispatch<SetStateAction<PollView[]>>,
  update: (current: PollView[]) => PollView[],
): void {
  const next = update(currentRef.current)
  currentRef.current = next
  setPolls(next)
}

function sortPollViews(polls: PollView[]): PollView[] {
  return polls.sort((left, right) =>
    left.item.createdAt - right.item.createdAt || left.item.id.localeCompare(right.item.id),
  )
}

export function useConversationPolls(
  account: Account,
  conversationId: string,
  enabled: boolean,
  messages: MessageRecord[] = [],
) {
  const [polls, setPolls] = useState<PollView[]>([])
  const [loading, setLoading] = useState(enabled)
  const [loadingOlder, setLoadingOlder] = useState(false)
  const [hasOlder, setHasOlder] = useState(false)
  const [cursor, setCursor] = useState<HistoryCursor | null>(null)
  const [error, setError] = useState<string | null>(null)
  const pollsRef = useRef(polls)
  const latestRevision = useRef(new Map<string, number>())
  const deletedPollIds = useRef(new Set<string>())
  const voteGenerations = useRef(new Map<string, number>())
  const fallbackMessages = useRef(messages)
  const mounted = useRef(true)
  const loadingOlderRef = useRef(false)
  const client = useSyncExternalStore(subscribeActiveClient, getActiveClientOrNull, getActiveClientOrNull)

  useEffect(() => { fallbackMessages.current = messages }, [messages])
  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])

  const hydrate = useCallback(async (item: PollItem, retainedMetadata?: PollMetadata | null): Promise<PollView> => {
    const deletedOptionIds = [...new Set(item.deletedOptionIds ?? [])]
    const deleted = new Set(deletedOptionIds)
    const currentItem: PollItem = {
      ...item,
      deletedOptionIds,
      counts: item.counts.filter((count) => !deleted.has(count.optionId)),
      extraOptions: (item.extraOptions ?? []).filter((option) => !deleted.has(option.optionId)),
      myVotes: item.myVotes.filter((optionId) => !deleted.has(optionId)),
      correctOptionId:
        item.correctOptionId != null && deleted.has(item.correctOptionId) ? null : item.correctOptionId,
    }
    let metadata = retainedMetadata ?? null
    if (metadata === null) {
      try {
        metadata = await getPollMetadata(account.id, conversationId, currentItem.id, currentItem.encryptedMeta)
      } catch (cause) {
        console.warn('[polls] could not read cached poll metadata', cause)
      }
    }
    const envelopeCopy = fallbackMessages.current.find((message) => message.pollData?.pollId === currentItem.id)?.pollData
    if (metadata === null && envelopeCopy !== undefined) {
      metadata = {
        title: envelopeCopy.title,
        description: envelopeCopy.description,
        options: envelopeCopy.options,
      }
      try {
        await savePollMetadata(account.id, conversationId, currentItem.id, currentItem.encryptedMeta, metadata)
      } catch (cause) {
        console.warn('[polls] could not cache poll data from the envelope', cause)
      }
    }
    if (metadata === null && typeof currentItem.creatorAccountId === 'string' && typeof currentItem.creatorDeviceNumber === 'number') {
      try {
        metadata = parsePollMetadata(await decryptPollMetadata(
          account,
          currentItem.creatorAccountId,
          currentItem.creatorDeviceNumber,
          currentItem.encryptedMeta,
        ))
        if (metadata !== null) {
          try {
            await savePollMetadata(account.id, conversationId, currentItem.id, currentItem.encryptedMeta, metadata)
          } catch (cause) {
            console.warn('[polls] could not cache decrypted poll metadata', cause)
          }
        }
      } catch (cause) {
        console.warn('[polls] could not decrypt poll metadata', cause)
      }
    }

    const extraTexts: Record<string, string | null> = {}
    for (const option of currentItem.extraOptions) {
      extraTexts[option.optionId] = null
      let cachedText: string | null = null
      try {
        cachedText = await getPollOptionText(
          account.id,
          conversationId,
          currentItem.id,
          option.optionId,
          option.encryptedMeta,
        )
      } catch (cause) {
        console.warn('[polls] could not read a cached proposed option', cause)
      }
      if (cachedText !== null) {
        extraTexts[option.optionId] = cachedText
        continue
      }
      if (typeof option.proposedByAccountId !== 'string' || typeof option.proposedByDeviceNumber !== 'number') continue
      let text: string | null
      try {
        const value = await decryptPollMetadata(
          account,
          option.proposedByAccountId,
          option.proposedByDeviceNumber,
          option.encryptedMeta,
        )
        text = parsePollOptionText(value)
      } catch (cause) {
        console.warn('[polls] could not decrypt a proposed option', cause)
        continue
      }
      extraTexts[option.optionId] = text
      if (text !== null) {
        try {
          await savePollOptionText(account.id, conversationId, currentItem.id, option.optionId, option.encryptedMeta, text)
        } catch (cause) {
          console.warn('[polls] could not cache a decrypted proposed option', cause)
        }
      }
    }
    return {
      item: currentItem,
      metadata: metadata === null
        ? null
        : { ...metadata, options: metadata.options.filter((option) => !deleted.has(option.id)) },
      extraTexts,
    }
  }, [account, conversationId])

  const applySnapshots = useCallback((snapshots: PollView[]) => {
    updatePollViews(pollsRef, setPolls, (current) => {
      const byId = new Map(current.map((poll) => [poll.item.id, poll]))
      for (const snapshot of snapshots) {
        const id = snapshot.item.id
        if (deletedPollIds.current.has(id)) continue
        const currentPoll = byId.get(id)
        const currentRevision = Math.max(
          latestRevision.current.get(id) ?? -1,
          currentPoll?.item.revision ?? -1,
        )
        if (snapshot.item.revision < currentRevision) continue
        latestRevision.current.set(id, snapshot.item.revision)
        if (currentPoll === undefined) {
          byId.set(id, snapshot)
          continue
        }
        const deletedOptions = new Set(snapshot.item.deletedOptionIds)
        const retainedMetadata = currentPoll.metadata === null
          ? null
          : {
            ...currentPoll.metadata,
            options: currentPoll.metadata.options.filter((option) => !deletedOptions.has(option.id)),
          }
        const extraTexts = Object.fromEntries((snapshot.item.extraOptions ?? []).map((option) => [
          option.optionId,
          snapshot.extraTexts[option.optionId] ?? currentPoll.extraTexts[option.optionId] ?? null,
        ]))
        byId.set(id, {
          ...snapshot,
          metadata: snapshot.metadata ?? retainedMetadata,
          extraTexts,
        })
      }
      return sortPollViews([...byId.values()])
    })
  }, [])

  const applyVoteResult = useCallback((snapshot: PollView, generation: number) => {
    const pollId = snapshot.item.id
    if (voteGenerations.current.get(pollId) !== generation || deletedPollIds.current.has(pollId)) return
    applySnapshots([snapshot])
    updatePollViews(pollsRef, setPolls, (current) => current.map((poll) => {
      if (poll.item.id !== pollId) return poll
      const deleted = new Set([
        ...(poll.item.deletedOptionIds ?? []),
        ...(snapshot.item.deletedOptionIds ?? []),
      ])
      return { ...poll, item: { ...poll.item, myVotes: snapshot.item.myVotes.filter((id) => !deleted.has(id)) } }
    }))
  }, [applySnapshots])

  const fetchPolls = useCallback(async (before?: HistoryCursor): Promise<PollPage> => {
    if (!enabled) return { polls: [], cursor: null, hasOlder: false }
    const rows = await listPolls(account, conversationId, {
      ...(before === undefined ? {} : before),
      limit: POLL_PAGE_SIZE,
    })
    const polls = await runReceiveWork(account.id, async () => {
      const result: PollView[] = []
      for (const item of rows) result.push(await hydrate(item))
      return result.sort((left, right) => left.item.createdAt - right.item.createdAt)
    })
    const oldest = rows.at(-1)
    return {
      polls,
      cursor: oldest === undefined ? null : { before: oldest.createdAt, beforeId: oldest.id },
      hasOlder: rows.length === POLL_PAGE_SIZE,
    }
  }, [account, conversationId, enabled, hydrate])

  const reload = useCallback(async () => {
    if (!enabled) return
    setLoading(true)
    setError(null)
    try {
      const page = await fetchPolls()
      if (mounted.current) {
        applySnapshots(page.polls)
        setCursor(page.cursor)
        setHasOlder(page.hasOlder)
      }
    } catch (cause) {
      if (mounted.current) setError(describeCause(cause))
    } finally {
      if (mounted.current) setLoading(false)
    }
  }, [applySnapshots, enabled, fetchPolls])

  useEffect(() => {
    if (!enabled) return
    let cancelled = false
    void (async () => {
      setLoading(true)
      setError(null)
      try {
        const page = await fetchPolls()
        if (!cancelled) {
          applySnapshots(page.polls)
          setCursor(page.cursor)
          setHasOlder(page.hasOlder)
        }
      } catch (cause) {
        if (!cancelled) setError(describeCause(cause))
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [applySnapshots, enabled, fetchPolls])

  const loadOlder = useCallback(async () => {
    if (!enabled || cursor === null || !hasOlder || loadingOlderRef.current) return
    loadingOlderRef.current = true
    setLoadingOlder(true)
    setError(null)
    try {
      const page = await fetchPolls(cursor)
      if (mounted.current) {
        applySnapshots(page.polls)
        setCursor(page.cursor)
        setHasOlder(page.hasOlder)
      }
    } catch (cause) {
      if (mounted.current) setError(describeCause(cause))
    } finally {
      loadingOlderRef.current = false
      if (mounted.current) setLoadingOlder(false)
    }
  }, [applySnapshots, cursor, enabled, fetchPolls, hasOlder])

  useEffect(() => {
    if (!enabled) return
    if (client === null) return
    const detachUpdated = client.on('pollUpdated', (event) => {
      if (event.conversationId !== conversationId) return
      const existing = pollsRef.current.find((poll) => poll.item.id === event.pollId)
      const currentRevision = Math.max(
        latestRevision.current.get(event.pollId) ?? -1,
        existing?.item.revision ?? -1,
      )
      if (event.revision < currentRevision) return
      latestRevision.current.set(event.pollId, event.revision)
      if (existing === undefined) {
        // PollUpdated omits the poll's encrypted metadata and creation settings.
        // A newly observed poll ID needs the conversation list endpoint once.
        void reload()
        return
      }
      const updated = applyPollAggregate(existing.item, event)
      const visibleExtraTexts = Object.fromEntries(updated.extraOptions.map((option) => [
        option.optionId,
        existing.extraTexts[option.optionId] ?? null,
      ]))
      applySnapshots([{ ...existing, item: updated, extraTexts: visibleExtraTexts }])
      void getPoll(account, event.pollId)
        .then((snapshot) => {
          if (snapshot.revision < event.revision) {
            void reload()
            return null
          }
          return runReceiveWork(account.id, () => hydrate(snapshot, existing.metadata))
        })
        .then((next) => { if (next !== null && mounted.current) applySnapshots([next]) })
        .catch((cause: unknown) => console.warn('[polls] could not apply an update', cause))
    })
    const detachDeleted = client.on('pollDeleted', (event) => {
      if (event.conversationId === conversationId) {
        deletedPollIds.current.add(event.pollId)
        updatePollViews(pollsRef, setPolls, (current) => current.filter((poll) => poll.item.id !== event.pollId))
      }
    })
    return () => { detachUpdated(); detachDeleted() }
  }, [account, account.id, applySnapshots, client, conversationId, enabled, hydrate, reload])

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
      applySnapshots(recovered)
    }).catch((cause: unknown) => console.warn('[polls] could not use poll data from the envelope', cause))
  }, [account.id, applySnapshots, hydrate, messages])

  const create = useCallback(async (metadata: PollMetadata, settings: PollDraftSettings): Promise<CreatedPoll> => {
    const created = await createConversationPoll(account, conversationId, metadata, settings)
    try {
      await savePollMetadata(account.id, conversationId, created.item.id, created.item.encryptedMeta, metadata)
    } catch (cause) {
      console.warn('[polls] could not cache locally authored poll metadata', cause)
    }
    const view: PollView = { item: created.item, metadata, extraTexts: {} }
    applySnapshots([view])
    return created
  }, [account, applySnapshots, conversationId])

  const vote = useCallback(async (pollId: string, optionIds: string[]) => {
    const current = pollsRef.current.find((poll) => poll.item.id === pollId)
    const generation = (voteGenerations.current.get(pollId) ?? 0) + 1
    voteGenerations.current.set(pollId, generation)
    const item = await votePoll(account, conversationId, pollId, optionIds)
    const next = await runReceiveWork(account.id, () => hydrate(item, current?.metadata))
    applyVoteResult(next, generation)
  }, [account, applyVoteResult, conversationId, hydrate])

  const proposeOption = useCallback(async (pollId: string, text: string) => {
    const encryptedMeta = await encryptPollOption(account, conversationId, text)
    const optionId = uuidV7().replaceAll('-', '')
    await addPollOption(account, conversationId, pollId, optionId, encryptedMeta)
    try {
      await savePollOptionText(account.id, conversationId, pollId, optionId, encryptedMeta, text)
    } catch (cause) {
      console.warn('[polls] could not cache a locally proposed option', cause)
    }
    updatePollViews(pollsRef, setPolls, (current) => current.map((view) => {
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
    await deletePollOption(account, conversationId, pollId, optionId)
    updatePollViews(pollsRef, setPolls, (current) => current.map((view) => view.item.id !== pollId ? view : ({
      ...view,
      item: {
        ...view.item,
        counts: view.item.counts.filter((count) => count.optionId !== optionId),
        extraOptions: (view.item.extraOptions ?? []).filter((option) => option.optionId !== optionId),
        myVotes: view.item.myVotes.filter((id) => id !== optionId),
        correctOptionId: view.item.correctOptionId === optionId ? null : view.item.correctOptionId,
        deletedOptionIds: [...new Set([...(view.item.deletedOptionIds ?? []), optionId])],
      },
      extraTexts: Object.fromEntries(Object.entries(view.extraTexts).filter(([id]) => id !== optionId)),
    })))
  }, [account, conversationId])

  const stop = useCallback(async (pollId: string) => {
    await stopPoll(account, conversationId, pollId)
    updatePollViews(pollsRef, setPolls, (current) => current.map((view) => view.item.id === pollId ? {
      ...view,
      item: { ...view.item, closedAt: nowSeconds() },
    } : view))
  }, [account, conversationId])

  const remove = useCallback(async (pollId: string) => {
    await deletePoll(account, conversationId, pollId)
    deletedPollIds.current.add(pollId)
    updatePollViews(pollsRef, setPolls, (current) => current.filter((poll) => poll.item.id !== pollId))
  }, [account, conversationId])

  return {
    polls: enabled ? polls : [],
    loading: enabled ? loading : false,
    loadingOlder: enabled ? loadingOlder : false,
    hasOlder: enabled && hasOlder,
    error: enabled ? error : null,
    reload, loadOlder, create, vote, proposeOption, removeOption, stop, remove,
  }
}
