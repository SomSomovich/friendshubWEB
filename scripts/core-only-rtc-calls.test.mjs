/** Run: node --import tsx --test scripts/core-only-rtc-calls.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

async function source(path) {
  return readFile(new URL(path, import.meta.url), 'utf8')
}

test('call actions and incoming signals have no TypeScript RTC engine fallback', async () => {
  const [manager, answer, incoming, accountStore] = await Promise.all([
    source('../src/calls/manager.ts'),
    source('../src/calls/answer.ts'),
    source('../src/calls/incoming.ts'),
    source('../src/state/accountStore.ts'),
  ])

  for (const code of [manager, answer, incoming, accountStore]) {
    assert.doesNotMatch(code, /getEngineMode|using TypeScript|TypeScript fallback/i)
    assert.doesNotMatch(code, /new CallSession\s*\(/)
  }
  assert.doesNotMatch(manager, /from '\.\/session'/)
  assert.match(manager, /getWasmCallController\(account\)/)
  assert.match(incoming, /getWasmCallController\(account\)/)
  assert.match(incoming, /controller\.handleSignal\(/)
  assert.match(accountStore, /handleCallSignal\(account, envelope, payload\)/)
})

test('ICE lookup goes through the named core BrowserApi operation', async () => {
  const ice = await source('../src/calls/iceServers.ts')
  assert.match(ice, /callCoreApi<IceServersResponse>\('getIceServers'/)
  assert.doesNotMatch(ice, /import \{\s*getIceServers\s*\} from '\.\.\/api\/webrtc'/)
  assert.doesNotMatch(ice, /fetch\s*\(/)
})

test('signal fanout keeps pairwise encryption and uploads only through the active push client', async () => {
  const [signal, wasmManager, push] = await Promise.all([
    source('../src/calls/signal.ts'),
    source('../src/calls/wasmManager.ts'),
    source('../src/wasm/core/pushClient.ts'),
  ])

  assert.match(signal, /pairwiseFanoutOrThrow/)
  assert.match(signal, /encodePayload\(/)
  assert.match(signal, /client\.uploadEnvelopes\(envelopes\)/)
  assert.match(wasmManager, /sendCallSignal\(account/)
  assert.match(wasmManager, /set_on_signal_failed/)
  assert.match(wasmManager, /endedCallIds\.has\(call\.call_id\)/)
  assert.match(push, /this\.client\.upload_envelopes\(envelopes\)/)
  assert.doesNotMatch(signal, /fetch\s*\(/)
})

test('call history writes use the named core BrowserApi operation', async () => {
  const recorder = await source('../src/calls/recorder.ts')
  assert.match(recorder, /callCoreApi\('recordCall'/)
  assert.doesNotMatch(recorder, /import \{[^}]*recordCall[^}]*\} from '\.\.\/api\/webrtc'/)
})
