import type { PollItem, PollMetadata } from '../api/polls'
import type { PollAggregateEvent } from '../ws/events'
import { nowSeconds } from './time'

/** Validates the encrypted, client-only mapping from opaque option ids to text. */
export function parsePollMetadata(value: unknown): PollMetadata | null {
  if (!isRecord(value) || typeof value['title'] !== 'string' || typeof value['description'] !== 'string' || !Array.isArray(value['options'])) return null
  const title = value['title']
  const description = value['description']
  if ([...title].length > 64 || [...description].length > 128) return null
  const options: PollMetadata['options'] = []
  const seen = new Set<string>()
  for (const option of value['options']) {
    if (!isRecord(option) || typeof option['id'] !== 'string' || typeof option['text'] !== 'string') return null
    if (option['id'].length < 1 || option['id'].length > 64 || [...option['text']].length < 1 || [...option['text']].length > 128 || seen.has(option['id'])) return null
    seen.add(option['id'])
    options.push({ id: option['id'], text: option['text'] })
  }
  return options.length >= 2 && options.length <= 15 ? { title, description, options } : null
}

export function parsePollOptionText(value: unknown): string | null {
  if (!isRecord(value) || typeof value['text'] !== 'string' || [...value['text']].length < 1 || [...value['text']].length > 128) return null
  return value['text']
}

export function visiblePollExtraOptions(
  options: PollItem['extraOptions'],
  isCreator: boolean,
): PollItem['extraOptions'] {
  return options.filter((option) => isCreator || (
    typeof option.proposedByAccountId === 'string' &&
    typeof option.proposedByDeviceNumber === 'number'
  ))
}

export function isValidPollDraft(
  metadata: PollMetadata,
  pollType: 'regular' | 'quiz',
  correctOptionId: string | null,
): boolean {
  const titleLength = [...metadata.title].length
  const optionIds = metadata.options.map((option) => option.id)
  return [...metadata.title.trim()].length > 0 && titleLength <= 64 && [...metadata.description].length <= 128 &&
    metadata.options.length >= 2 && metadata.options.length <= 15 &&
    metadata.options.every((option) => option.id.length >= 1 && option.id.length <= 64 && [...option.text.trim()].length > 0 && [...option.text].length <= 128) &&
    new Set(optionIds).size === optionIds.length &&
    (pollType !== 'quiz' || optionIds.includes(correctOptionId ?? ''))
}

/** Applies a complete revisioned aggregate snapshot and its deleted option ids. */
export function applyPollAggregate(item: PollItem, event: PollAggregateEvent): PollItem {
  const deletedOptionIds = [...new Set(event.deletedOptionIds)]
  const deleted = new Set(deletedOptionIds)
  const correctOptionId = event.correctOptionId
  return {
    ...item,
    revision: event.revision,
    counts: event.counts.filter((count) => !deleted.has(count.optionId)),
    totalVoters: event.totalVoters,
    closedAt: event.closedAt,
    correctOptionId: correctOptionId !== null && deleted.has(correctOptionId) ? null : correctOptionId,
    extraOptions: event.extraOptions.filter((option) => !deleted.has(option.optionId)),
    deletedOptionIds,
    myVotes: item.myVotes.filter((optionId) => !deleted.has(optionId)),
  }
}

export function isPollClosed(item: Pick<PollItem, 'closedAt' | 'closesAt'>, now = nowSeconds()): boolean {
  return item.closedAt != null || (item.closesAt != null && item.closesAt <= now)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
