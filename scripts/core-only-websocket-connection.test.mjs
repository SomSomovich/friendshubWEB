/** Run: node --import tsx --test scripts/core-only-websocket-connection.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { WasmPushClient } from '../src/wasm/core/pushClient.ts'

const account = { sessionToken: 'session-token', deviceNumber: 7 }
const callbackNames = [
  'connected', 'disconnected', 'delivery', 'receipt', 'presence', 'typing',
  'read_receipt', 'bot_message', 'bot_message_edited', 'bot_message_deleted',
  'channel_post', 'conversation_updated', 'history_request_relay', 'nudge',
  'nudge_result', 'conversation_expired', 'scheduled_created', 'scheduled_cancelled',
  'folders_updated', 'poll_updated', 'poll_deleted', 'server_error', 'fatal_error',
  'transport_error', 'protocol_error', 'callback_error',
]

test('the connection module has no TypeScript WebSocket transport or engine fallback', async () => {
  const source = await readFile(new URL('../src/state/connection.ts', import.meta.url), 'utf8')

  assert.match(source, /new core\.BrowserPushClient\(/)
  assert.match(source, /new WasmPushClient\(/)
  assert.doesNotMatch(source, /import\s+\{[^}]*\bWsClient(?:\s*,|\s*\})/)
  assert.doesNotMatch(source, /new WsClient\(/)
  assert.doesNotMatch(source, /getEngineMode|subscribeEngineMode|ClientEngine/)
  assert.doesNotMatch(source, /using TypeScript|typescript fallback/i)
})

test('push callbacks are registered before start and auth/device values reach core', async () => {
  const callbacks = new Map()
  let startedWith
  const client = {
    set_on_connected: (callback) => callbacks.set('connected', callback),
    ...Object.fromEntries(callbackNames.filter((name) => name !== 'connected').map((name) => [
      `set_on_${name}`,
      (callback) => callbacks.set(name, callback),
    ])),
    start: async (...args) => {
      assert.deepEqual([...callbacks.keys()].sort(), [...callbackNames].sort())
      startedWith = args
    },
    close: async () => {},
    free: () => {},
    get isConnected() { return false },
  }
  const push = new WasmPushClient(client)

  await push.connect(account)
  assert.deepEqual(startedWith, ['session-token', 7])
  await push.close()
})
