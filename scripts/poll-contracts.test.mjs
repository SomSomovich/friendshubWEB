/** Run: node --import tsx --test scripts/poll-contracts.test.mjs */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseKnownPayload } from '../src/crypto/payloads.ts'
import { buildMessageRecord } from '../src/crypto/receive.ts'
import { base64ToBytes, bytesToBase64, base64ToHex, hexToBase64 } from '../src/utils/base64.ts'
import { applyPollAggregate, isPollClosed, isValidPollDraft, parsePollMetadata, parsePollOptionText, visiblePollExtraOptions } from '../src/utils/polls.ts'

const poll = {
  id: 'poll-1', conversationId: 'conversation-1', creatorAccountId: 'creator', creatorDeviceNumber: 2,
  pollType: 'regular', allowsMultiple: false, allowsRevoting: true, allowsUserOptions: true,
  encryptedMeta: 'cipher', closesAt: null, closedAt: null, createdAt: 100,
  counts: [{ optionId: 'a', count: 2 }, { optionId: 'b', count: 1 }, { optionId: 'x', count: 0 }],
  totalVoters: 3, myVotes: ['a'], correctOptionId: null,
  extraOptions: [{ optionId: 'x', encryptedMeta: 'old', proposedByAccountId: 'member', proposedByDeviceNumber: 3, createdAt: 90 }],
}

test('poll metadata accepts Unicode at the documented boundaries and rejects malformed ids/options', () => {
  const value = { title: '😀'.repeat(64), description: '😀'.repeat(128), options: [
    { id: 'a', text: '👍'.repeat(128) }, { id: 'b', text: 'No' },
  ] }
  assert.deepEqual(parsePollMetadata(value), value)
  assert.equal(parsePollMetadata({ ...value, title: `${value.title}x` }), null)
  assert.equal(parsePollMetadata({ ...value, options: [{ id: 'same', text: 'A' }, { id: 'same', text: 'B' }] }), null)
  assert.equal(parsePollMetadata({ ...value, options: [{ id: 'a', text: '' }, { id: 'b', text: 'B' }] }), null)
  assert.equal(parsePollOptionText({ text: '😀'.repeat(128) }), '😀'.repeat(128))
  assert.equal(parsePollOptionText({ text: '😀'.repeat(129) }), null)
})

test('poll envelope payloads require a poll id and valid client-only metadata', () => {
  const payload = { kind: 'poll', poll_id: 'poll-1', title: 'Lunch?', description: '', options: [
    { id: 'a', text: 'Pizza' }, { id: 'b', text: 'Sushi' },
  ] }
  assert.deepEqual(parseKnownPayload(payload), payload)
  assert.equal(parseKnownPayload({ ...payload, poll_id: 4 }), null)
  assert.equal(parseKnownPayload({ ...payload, options: [] }), null)
})

test('poll draft validation enforces field bounds, option count, uniqueness, and quiz answer', () => {
  const draft = {
    title: '😀'.repeat(64), description: 'd'.repeat(128),
    options: [{ id: 'a', text: '😀'.repeat(128) }, { id: 'b', text: 'Sushi' }],
  }
  assert.equal(isValidPollDraft(draft, 'regular', null), true)
  assert.equal(isValidPollDraft(draft, 'quiz', 'b'), true)
  assert.equal(isValidPollDraft(draft, 'quiz', null), false)
  assert.equal(isValidPollDraft({ ...draft, title: '   ' }, 'regular', null), false)
  assert.equal(isValidPollDraft({ ...draft, options: [...draft.options, ...draft.options] }, 'regular', null), false)
  assert.equal(isValidPollDraft({ ...draft, options: [{ id: 'a', text: 'A' }, { id: 'a', text: 'B' }] }, 'regular', null), false)
})

test('decrypted poll envelopes are stored as hidden history rows keyed by poll id', () => {
  const metadata = { title: 'Lunch?', description: '', options: [{ id: 'a', text: 'Pizza' }, { id: 'b', text: 'Sushi' }] }
  const envelope = {
    envelopeId: 'envelope-1', senderAccountId: 'creator', senderDeviceNumber: 2,
    recipientAccountId: 'self', recipientDeviceNumber: 1, envelopeType: 2, clientTimestamp: 123,
  }
  const record = buildMessageRecord(
    { id: 'self', deviceNumber: 1 },
    'conversation-1',
    envelope,
    { kind: 'poll', poll_id: 'poll-1', ...metadata },
    'sent',
    123,
  )
  assert.equal(record.messageId, 'poll-1')
  assert.equal(record.plaintext, 'Lunch?')
  assert.deepEqual(record.pollData, { pollId: 'poll-1', ...metadata })
  assert.deepEqual(record.attachments, [])
})

test('PollUpdated replaces the full user-option list and updates aggregate state', () => {
  const updated = applyPollAggregate(poll, {
    pollId: poll.id,
    conversationId: poll.conversationId,
    counts: [{ optionId: 'a', count: 3 }, { optionId: 'b', count: 1 }],
    totalVoters: 4,
    closedAt: 200,
    correctOptionId: 'a',
    extraOptions: [],
  })
  assert.deepEqual(updated.counts, [{ optionId: 'a', count: 3 }, { optionId: 'b', count: 1 }])
  assert.deepEqual(updated.extraOptions, [])
  assert.equal(updated.totalVoters, 4)
  assert.equal(updated.closedAt, 200)
  assert.equal(updated.correctOptionId, 'a')
  assert.equal(poll.extraOptions.length, 1)
})

test('timer and closed timestamp both close a poll', () => {
  assert.equal(isPollClosed(poll, 100), false)
  assert.equal(isPollClosed({ ...poll, closesAt: 200 }, 199), false)
  assert.equal(isPollClosed({ ...poll, closesAt: 200 }, 200), true)
  assert.equal(isPollClosed({ ...poll, closedAt: 100 }), true)
})

test('legacy proposed options without a sender device stay hidden except to the poll creator for removal', () => {
  const legacy = { optionId: 'legacy', encryptedMeta: 'cipher', proposedByAccountId: 'member', proposedByDeviceNumber: null, createdAt: 90 }
  const current = { optionId: 'current', encryptedMeta: 'cipher', proposedByAccountId: 'member', proposedByDeviceNumber: 3, createdAt: 100 }
  assert.deepEqual(visiblePollExtraOptions([legacy, current], false), [current])
  assert.deepEqual(visiblePollExtraOptions([legacy, current], true), [legacy, current])
})

test('base64 helpers round-trip arbitrary bytes without changing ciphertext', () => {
  const bytes = Uint8Array.of(0, 1, 2, 127, 128, 255)
  assert.deepEqual(base64ToBytes(bytesToBase64(bytes)), bytes)
  assert.equal(base64ToHex(bytesToBase64(bytes)), '0001027f80ff')
  assert.equal(hexToBase64('0001027f80ff'), bytesToBase64(bytes))
})
