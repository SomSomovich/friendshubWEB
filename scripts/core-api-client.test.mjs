import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createCoreApiCaller } from '../src/api/coreClient.ts'

function makeRuntime(operation) {
  const instances = []
  class BrowserApi {
    constructor(baseUrl) {
      this.baseUrl = baseUrl
      this.calls = []
      this.freed = false
      instances.push(this)
    }

    setTimeoutMs(value) { this.timeoutMs = value }
    setSession(token, deviceNumber) { this.session = { token, deviceNumber } }
    setRetryOnRateLimit(value) { this.retryOnRateLimit = value }
    free() { this.freed = true }
  }
  BrowserApi.prototype[operation.name] = operation
  return { module: { BrowserApi }, instances }
}

test('core API operation receives session, timeout and arguments then releases Rust memory', async () => {
  const operation = async function listConversations(input) {
    this.calls.push(input)
    return [{ id: 'conversation-1' }]
  }
  const runtime = makeRuntime(operation)
  const invoke = createCoreApiCaller(async () => runtime.module)

  const result = await invoke('listConversations', [{ includeArchived: true }], {
    account: { sessionToken: 'session-token', deviceNumber: 4 },
    timeoutMs: 1200,
    baseUrl: 'https://api.example/api/v1',
  })

  assert.deepEqual(result, [{ id: 'conversation-1' }])
  assert.equal(runtime.instances[0].baseUrl, 'https://api.example/api/v1')
  assert.deepEqual(runtime.instances[0].session, { token: 'session-token', deviceNumber: 4 })
  assert.equal(runtime.instances[0].timeoutMs, 1200)
  assert.deepEqual(runtime.instances[0].calls, [{ includeArchived: true }])
  assert.equal(runtime.instances[0].freed, true)
})

test('core API operation receives AbortSignal in its operation input', async () => {
  let received
  const operation = async function searchContacts(input) { received = input }
  const runtime = makeRuntime(operation)
  const invoke = createCoreApiCaller(async () => runtime.module)
  const controller = new AbortController()

  await invoke('searchContacts', [null], { signal: controller.signal })

  assert.equal(received.signal, controller.signal)
  assert.equal(runtime.instances[0].freed, true)
})

test('core API operation with a leading credential receives AbortSignal in its data input', async () => {
  let received
  const operation = async function pollBotUpdates(token, input) {
    received = { token, input }
  }
  const runtime = makeRuntime(operation)
  const invoke = createCoreApiCaller(async () => runtime.module)
  const controller = new AbortController()

  await invoke('pollBotUpdates', ['bot-token', { timeout: 10 }], { signal: controller.signal })

  assert.equal(received.token, 'bot-token')
  assert.equal(received.input.timeout, 10)
  assert.equal(received.input.signal, controller.signal)
})

test('core API receives the rate-limit policy and WEB does not replay a failed request', async () => {
  let attempts = 0
  const operation = async function createDirectConversation() {
    attempts += 1
    throw Object.assign(new Error('rate limited'), {
      status: 429,
      code: 'rate_limited',
      retryAfterMs: 0,
    })
  }
  const runtime = makeRuntime(operation)
  const invoke = createCoreApiCaller(async () => runtime.module)

  await assert.rejects(invoke('createDirectConversation', [], { retryOnRateLimit: false }), {
    status: 429,
    code: 'rate_limited',
  })
  assert.equal(attempts, 1)
  assert.equal(runtime.instances.length, 1)
  assert.equal(runtime.instances[0].retryOnRateLimit, false)
  assert.equal(runtime.instances[0].freed, true)
})

test('missing core API operations fail explicitly without creating an unbounded fallback', async () => {
  const runtime = makeRuntime(async function unused() {})
  const invoke = createCoreApiCaller(async () => runtime.module)

  await assert.rejects(invoke('missingOperation'), (error) => {
    assert.equal(error.code, 'unsupported_operation')
    assert.equal(error.status, 501)
    return true
  })
  assert.equal(runtime.instances[0].freed, true)
})
