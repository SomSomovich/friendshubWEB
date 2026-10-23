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
