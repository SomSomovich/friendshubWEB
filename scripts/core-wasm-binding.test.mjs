/** Run: node --import tsx --test scripts/core-wasm-binding.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

test('the checked-in core binding instantiates and releases its browser clients', async () => {
  const wasmPath = new URL('../src/wasm/core/friendshub_core_wasm_bg.wasm', import.meta.url)
  const core = await import('../src/wasm/core/friendshub_core_wasm.js')
  await core.default({ module_or_path: new Uint8Array(await readFile(wasmPath)) })
  assert.equal(core.ping(), 'pong')

  const rest = new core.BrowserRestClient('https://api.example.test/api/v1')
  rest.set_device_number(7)
  rest.set_timeout_ms(1000)
  rest.free()

  const api = new core.BrowserApi('https://api.example.test/api/v1')
  api.setTimeoutMs(1000)
  assert.equal(typeof api.getAvatarImage, 'function')
  assert.equal(typeof api.answerBotCallbackQuery, 'function')
  const payloadHex = api.buildMessagePayload('stable-message-id', {
    text: 'hello',
    replyTo: { messageId: 'reply-id', preview: 'quoted', senderAccountId: 'sender-id' },
    forwardFrom: {
      originalMessageId: 'original-id',
      originalConversationId: 'conversation-id',
      originalSenderAccountId: 'original-sender',
      originalSenderDisplay: 'Alice',
      originalCreatedAt: 42,
    },
    attachmentIds: ['attachment-id'],
  }, 123)
  const payload = JSON.parse(Buffer.from(payloadHex, 'hex').toString('utf8'))
  assert.deepEqual(payload, {
    kind: 'message',
    message_id: 'stable-message-id',
    text: 'hello',
    reply_to: { message_id: 'reply-id', preview: 'quoted', sender_account_id: 'sender-id' },
    forward_from: {
      original_message_id: 'original-id',
      original_conversation_id: 'conversation-id',
      original_sender_account_id: 'original-sender',
      original_sender_display: 'Alice',
      original_created_at: 42,
    },
    attachment_ids: ['attachment-id'],
    created_at: 123,
  })
  assert.throws(() => api.buildMessagePayload('stable-message-id', { text: 1 }, 123))

  const senderAccount = 'wasm-sender-account'
  const recipientAccount = 'wasm-recipient-account'
  core.generate_identity(senderAccount, 41)
  core.generate_identity(recipientAccount, 42)
  const prekeys = JSON.parse(core.generate_prekeys(recipientAccount, 2))
  const bundle = {
    registration_id: 42,
    device_number: 4,
    identity_key_pub: core.local_identity_public(recipientAccount),
    signed_prekey: prekeys.signed_prekey,
    kyber_last_resort: prekeys.kyber_last_resort,
    one_time_prekey: prekeys.one_time_prekeys[0],
  }
  core.establish_session(senderAccount, recipientAccount, 4, 3, JSON.stringify(bundle))
  api.setSession('test-session-token', 3)
  const encrypted = await api.encryptForDevice(
    senderAccount,
    recipientAccount,
    4,
    3,
    Buffer.from('message payload', 'utf8').toString('hex'),
  )
  assert.equal(encrypted.isPrekeyMessage, true)
  const opened = core.decrypt(
    recipientAccount,
    senderAccount,
    3,
    4,
    encrypted.ciphertextHex,
    true,
  )
  assert.equal(Buffer.from(opened, 'hex').toString('utf8'), 'message payload')
  core.reset(senderAccount)
  core.reset(recipientAccount)

  const attachmentKey = JSON.parse(core.generate_attachment_key())
  const chunk = Uint8Array.from(Buffer.from('attachment chunk'))
  const sealedChunk = core.seal_chunk(attachmentKey.key_hex, attachmentKey.base_nonce_hex, 5n, chunk)
  const openedChunk = core.open_chunk(
    attachmentKey.key_hex,
    attachmentKey.base_nonce_hex,
    5n,
    sealedChunk,
  )
  assert.equal(Buffer.from(openedChunk).toString('utf8'), 'attachment chunk')
  assert.throws(() => core.open_chunk(
    attachmentKey.key_hex,
    attachmentKey.base_nonce_hex,
    6n,
    sealedChunk,
  ))
  api.free()

  const rtc = new core.BrowserRtcManager()
  const calls = new core.BrowserCallManager(rtc, async () => ({ iceServers: [] }), async () => {})
  assert.equal(calls.active_call(), null)
  calls.close()
  calls.free()
  rtc.free()

  const push = new core.BrowserPushClient('wss://api.example.test/ws')
  assert.equal(push.isConnected, false)
  await push.close()
  push.free()
})
