import assert from 'node:assert/strict'
import { test } from 'node:test'
import { distinctSenderIds } from '../src/hooks/useSenderNames.ts'

globalThis.window = {
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  addEventListener: () => {},
}
globalThis.document = {
  documentElement: { lang: '', getAttribute: () => null, setAttribute: () => {} },
}

test('channel sidebar preview revision changes when the latest post is edited in place', () => {
  return import('../src/hooks/useChatList.ts').then(({ channelPostPreviewRevision }) => {
    const conversations = [{ id: 'channel-1', kind: 'channel' }]
    const initial = { 'account-a:channel-1': [{ id: 'post-1', text: 'old text', attachmentIds: [] }] }
    const edited = { 'account-a:channel-1': [{ id: 'post-1', text: 'new text', attachmentIds: [] }] }

    assert.notEqual(
      channelPostPreviewRevision('account-a', conversations, initial),
      channelPostPreviewRevision('account-a', conversations, edited),
    )
  })
})

test('visible local read marker advances through the newest displayed sender timestamp', () => {
  return import('../src/hooks/useReadReceipts.ts').then(({ markVisibleMessagesRead }) => {
    const calls = []
    markVisibleMessagesRead({ markRead: (...args) => calls.push(args) }, 'conversation-1', 1_900_000_000)

    assert.deepEqual(calls, [['conversation-1', 1_900_000_000]])
  })
})

test('sender profile candidates reserve one slot per distinct author', () => {
  assert.deepEqual(distinctSenderIds(['repeat', 'repeat', 'other', 'repeat']), ['repeat', 'other'])
})

test('search results are hidden while their conversation revision is being rescanned', () => {
  return import('../src/hooks/useChatSearch.ts').then(({ visibleSearchResult }) => {
    const settled = { needle: 'needle', revision: 4, results: [{ id: 'deleted-hit' }], index: 0 }
    assert.deepEqual(visibleSearchResult(settled, 'needle', 5), { needle: '', revision: -1, results: [], index: -1 })
    assert.equal(visibleSearchResult(settled, 'needle', 4), settled)
  })
})

test('a reactivated push registration observer shares a transient failure and can retry', async () => {
  const { getOrStartPushRegistration } = await import('../src/hooks/usePushRegistration.ts')
  const requests = new Map()
  let attempts = 0
  let resolveFirst
  const register = () => {
    attempts += 1
    if (attempts === 1) {
      return new Promise((resolve) => { resolveFirst = resolve })
    }
    return Promise.resolve({ kind: 'subscribed' })
  }

  const originalEffectRequest = getOrStartPushRegistration(requests, 'account-a:session:1', register)
  const activeEffectRequest = getOrStartPushRegistration(requests, 'account-a:session:1', register)
  assert.strictEqual(activeEffectRequest, originalEffectRequest)
  assert.equal(attempts, 1)

  resolveFirst({ kind: 'failed', reason: 'temporary failure' })
  assert.deepEqual(await activeEffectRequest, { kind: 'failed', reason: 'temporary failure' })
  assert.equal(requests.has('account-a:session:1'), false)

  assert.deepEqual(await getOrStartPushRegistration(requests, 'account-a:session:1', register), { kind: 'subscribed' })
  assert.equal(attempts, 2)
})

test('inactive video recorder teardown releases media and resets every recording ref', () => {
  return import('../src/hooks/useVideoCircleRecorder.ts').then(({ resetVideoRecorderSession }) => {
    const refs = {
      recorder: { current: {} },
      chunks: { current: [new Blob(['partial'])] },
      cancelled: { current: false },
    }
    const state = { released: 0, recording: true, seconds: 12 }

    resetVideoRecorderSession({
      recorderRef: refs.recorder,
      chunksRef: refs.chunks,
      cancelledRef: refs.cancelled,
      releaseStreams: () => { state.released += 1 },
      setRecording: (recording) => { state.recording = recording },
      setSeconds: (seconds) => { state.seconds = seconds },
    })

    assert.equal(refs.recorder.current, null)
    assert.deepEqual(refs.chunks.current, [])
    assert.equal(refs.cancelled.current, true)
    assert.deepEqual(state, { released: 1, recording: false, seconds: 0 })
  })
})
