/** Run: node --import tsx --test scripts/wasm-push-adapter.test.mjs */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { WasmPushClient } from '../src/wasm/core/pushClient.ts'

const firstId = '019a1234-1234-7000-8000-000000000001'
const secondId = '019a1234-1234-7000-8000-000000000002'
const eventNames = [
  'connected', 'disconnected', 'delivery', 'receipt', 'presence', 'typing', 'read_receipt',
  'bot_message', 'bot_message_edited', 'bot_message_deleted', 'channel_post',
  'conversation_updated', 'history_request_relay', 'nudge', 'nudge_result',
  'conversation_expired', 'scheduled_created', 'scheduled_cancelled', 'folders_updated',
  'poll_updated', 'poll_deleted', 'server_error', 'fatal_error', 'transport_error',
  'protocol_error', 'callback_error',
]

function envelope(envelopeId) {
  return {
    envelopeId,
    senderAccountId: firstId,
    senderDeviceNumber: 2,
    recipientAccountId: secondId,
    recipientDeviceNumber: 3,
    envelopeType: 2,
    isPrekeyMessage: false,
    ciphertext: '12ab',
    clientTimestamp: 100,
    conversationId: secondId,
    senderIsBot: false,
    sendAt: 0,
  }
}

function pushHarness(overrides = {}) {
  const callbacks = new Map()
  const client = {
    get isConnected() { return true },
    free: () => {},
    ...Object.fromEntries(eventNames.map((name) => [
      `set_on_${name}`,
      (callback) => callbacks.set(name, callback),
    ])),
    start: async () => ({ sessionId: 'session' }),
    close: async () => {},
    upload_envelopes: async () => {},
    ack_envelopes: async () => {},
    send_typing: () => {},
    send_nudge: () => {},
    request_history: () => {},
    ...overrides,
  }
  return {
    client,
    callbacks,
    emit(name, payload) {
      const callback = callbacks.get(name)
      assert.equal(typeof callback, 'function', `callback ${name} is installed`)
      callback(payload)
    },
  }
}

function envelopeUpload(id) {
  return {
    envelopeId: id,
    senderAccountId: firstId,
    senderDeviceNumber: 2,
    recipientAccountId: secondId,
    recipientDeviceNumber: 3,
    envelopeType: 2,
    isPrekeyMessage: false,
    ciphertext: '12ab',
    clientTimestamp: 100,
    conversationId: secondId,
    senderIsBot: false,
  }
}

test('binds core callbacks and forwards normalized connection, delivery, and receipt events', () => {
  const harness = pushHarness()
  const adapter = new WasmPushClient(harness.client)
  const seen = []
  adapter.on('connected', (value) => seen.push(['connected', value]))
  adapter.on('delivery', (value) => seen.push(['delivery', value]))
  adapter.on('receipt', (value) => seen.push(['receipt', value]))

  assert.ok(eventNames.every((name) => harness.callbacks.has(name)))
  harness.emit('connected', {
    sessionId: 'session-id', accountId: firstId, deviceNumber: 7, serverTimestamp: 123,
  })
  harness.emit('delivery', { envelopes: [envelope(firstId)] })
  harness.emit('receipt', {
    envelopeIds: [firstId, secondId], serverTimestamps: [321, 321],
  })

  assert.deepEqual(seen, [
    ['connected', { sessionId: 'session-id', accountId: firstId, deviceNumber: 7, serverTimestamp: 123 }],
    ['delivery', { envelopes: [{
      envelopeId: firstId, senderAccountId: firstId, senderDeviceNumber: 2,
      recipientAccountId: secondId, recipientDeviceNumber: 3, envelopeType: 2,
      isPrekeyMessage: false, ciphertext: '12ab', clientTimestamp: 100,
      conversationId: secondId, senderIsBot: false, sendAt: 0,
    }] }],
    ['receipt', { envelopeIds: [firstId, secondId], serverTimestamps: [321, 321] }],
  ])
})

test('forwards normalized metadata, presence, polling, and fatal-server events', () => {
  const harness = pushHarness()
  const adapter = new WasmPushClient(harness.client)
  const received = new Map()
  for (const name of [
    'presence', 'typing', 'readReceipt', 'botMessage', 'botMessageEdited', 'botMessageDeleted',
    'channelPost', 'conversationUpdated', 'historyRequest', 'nudge', 'nudgeResult',
    'conversationExpired', 'scheduledCreated', 'scheduledCancelled', 'foldersUpdated',
    'pollUpdated', 'pollDeleted', 'error', 'fatal',
  ]) {
    adapter.on(name, (payload) => received.set(name, payload))
  }

  harness.emit('presence', {
    accountId: firstId, isOnline: true, lastSeen: 10,
    customStatusText: null, customStatusEmoji: '🌿', customStatusExpiresAt: 20,
  })
  harness.emit('typing', { conversationId: secondId, accountId: firstId })
  harness.emit('read_receipt', {
    conversationId: secondId, accountId: firstId, lastReadAt: 30,
  })
  harness.emit('bot_message', {
    messageId: 'message', botId: firstId, accountId: secondId,
    text: 'hello', replyToMessageId: null, replyMarkup: null, createdAt: 40,
  })
  harness.emit('bot_message_edited', {
    messageId: 'message', text: 'edited', replyMarkup: null, editedAt: 41,
  })
  harness.emit('bot_message_deleted', { messageId: 'message', deletedAt: 42 })
  harness.emit('channel_post', {
    postId: 'post', channelId: secondId, authorType: 'account',
    authorId: firstId, text: 'post body', attachmentIds: ['file'],
    replyToPostId: null, createdAt: 43,
  })
  harness.emit('conversation_updated', {
    conversationId: secondId, title: 'title', description: '',
    isPublic: false, membersChanged: true,
  })
  harness.emit('history_request_relay', {
    fromDeviceNumber: 3, conversationIds: [secondId],
  })
  harness.emit('nudge', { conversationId: secondId, fromAccountId: firstId })
  harness.emit('nudge_result', { delivered: true })
  harness.emit('conversation_expired', { conversationId: secondId })
  harness.emit('scheduled_created', {
    envelopeId: firstId, conversationId: null, sendAt: 50,
  })
  harness.emit('scheduled_cancelled', { envelopeId: firstId })
  harness.emit('folders_updated', { accountId: firstId })
  harness.emit('poll_updated', {
    pollId: 'poll', conversationId: secondId, revision: 2,
    counts: [{ optionId: 'yes', count: 4 }], totalVoters: 4, closedAt: null,
    correctOptionId: null,
    extraOptions: [{
      optionId: 'maybe', encryptedMeta: 'AQID',
      proposedByAccountId: firstId, proposedByDeviceNumber: 7, createdAt: 51,
    }],
    deletedOptionIds: ['old'],
  })
  harness.emit('poll_deleted', { pollId: 'poll', conversationId: secondId })
  harness.emit('server_error', {
    code: 'internal', message: 'sensitive details', fatal: true, reference: ' ref-1 ',
  })
  harness.emit('fatal_error', { code: 'internal', message: 'internal server error' })

  assert.deepEqual(received.get('presence'), {
    accountId: firstId, isOnline: true, lastSeen: 10, customStatusText: null,
    customStatusEmoji: '🌿', customStatusExpiresAt: 20,
  })
  assert.deepEqual(received.get('typing'), { conversationId: secondId, accountId: firstId })
  assert.deepEqual(received.get('readReceipt'), {
    conversationId: secondId, accountId: firstId, lastReadAt: 30,
  })
  assert.deepEqual(received.get('botMessage'), {
    messageId: 'message', botId: firstId, accountId: secondId, text: 'hello',
    replyToMessageId: null, replyMarkup: null, createdAt: 40,
  })
  assert.deepEqual(received.get('channelPost'), {
    postId: 'post', channelId: secondId, authorType: 'account', authorId: firstId,
    text: 'post body', attachmentIds: ['file'], replyToPostId: null, createdAt: 43,
  })
  assert.deepEqual(received.get('conversationUpdated'), {
    conversationId: secondId, title: 'title', description: '', isPublic: false, membersChanged: true,
  })
  assert.deepEqual(received.get('historyRequest'), {
    fromDeviceNumber: 3, conversationIds: [secondId],
  })
  assert.deepEqual(received.get('scheduledCreated'), {
    envelopeId: firstId, conversationId: null, sendAt: 50,
  })
  assert.deepEqual(received.get('pollUpdated'), {
    pollId: 'poll', conversationId: secondId, revision: 2,
    counts: [{ optionId: 'yes', count: 4 }], totalVoters: 4, closedAt: null,
    correctOptionId: null,
    extraOptions: [{
      optionId: 'maybe', encryptedMeta: 'AQID', proposedByAccountId: firstId,
      proposedByDeviceNumber: 7, createdAt: 51,
    }],
    deletedOptionIds: ['old'],
  })
  assert.deepEqual(received.get('error'), {
    code: 'internal', message: 'internal server error', fatal: true, reference: 'ref-1',
  })
  assert.deepEqual(received.get('fatal'), { code: 'internal', message: 'internal server error' })
})

test('forwards browser API operations and resolves upload only after full receipt', async () => {
  let sentBatch
  const harness = pushHarness({
    upload_envelopes: async (batch) => {
      sentBatch = batch
      harness.emit('receipt', {
        envelopeIds: [firstId], serverTimestamps: [456],
      })
    },
  })
  const adapter = new WasmPushClient(harness.client, { receiptTimeoutMs: 20 })
  let outcome = 'pending'
  const pending = adapter.uploadEnvelopesAndWaitForReceipt([
    envelopeUpload(firstId), envelopeUpload(secondId),
  ]).then((timestamp) => {
    outcome = 'resolved'
    return timestamp
  }, (error) => {
    outcome = 'rejected'
    throw error
  })

  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(outcome, 'pending', 'one envelope receipt must not complete a two-envelope upload')
  harness.emit('receipt', { envelopeIds: [secondId], serverTimestamps: [457] })
  const timestamp = await pending

  assert.equal(timestamp, 456)
  assert.deepEqual(sentBatch, [envelopeUpload(firstId), envelopeUpload(secondId)])

  await adapter.ackEnvelopes([firstId])
  adapter.sendTyping(secondId)
  adapter.sendNudge(secondId, firstId)
  adapter.requestHistory(3, [secondId])
})

test('disconnect rejects a receipt wait and empty uploads return without contacting core', async () => {
  let uploadCalls = 0
  const harness = pushHarness({ upload_envelopes: () => {
    uploadCalls += 1
    return new Promise(() => {})
  } })
  const adapter = new WasmPushClient(harness.client, { receiptTimeoutMs: 100 })
  assert.equal(await adapter.uploadEnvelopesAndWaitForReceipt([]), null)
  assert.equal(uploadCalls, 0, 'empty batches must not dispatch upload_envelopes')

  const pending = adapter.uploadEnvelopesAndWaitForReceipt([envelopeUpload(firstId)])
  harness.emit('disconnected', { reason: 'network lost', final: false })
  await assert.rejects(pending, (error) => error.code === 'closed')
})

test('receipt timeout rejects with the typed timeout code', async () => {
  const harness = pushHarness({ upload_envelopes: async () => {} })
  const adapter = new WasmPushClient(harness.client, { receiptTimeoutMs: 5 })
  await assert.rejects(
    adapter.uploadEnvelopesAndWaitForReceipt([envelopeUpload(firstId)]),
    (error) => error.code === 'receipt_timeout',
  )
})

test('close releases the generated client once and rejects later operations', async () => {
  let closeCount = 0
  let freeCount = 0
  const harness = pushHarness({
    close: async () => { closeCount += 1 },
    free: () => { freeCount += 1 },
  })
  const adapter = new WasmPushClient(harness.client)

  await Promise.all([adapter.close(), adapter.close(), adapter.close()])

  assert.equal(closeCount, 1)
  assert.equal(freeCount, 1)
  assert.equal(adapter.isConnected, false)
  await assert.rejects(adapter.connect({ sessionToken: 'token', deviceNumber: 1 }), { code: 'closed' })
})
