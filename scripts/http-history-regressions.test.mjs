/** Run: node --import tsx --test scripts/http-history-regressions.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'

const accountId = '019a1234-1234-7000-8000-000000000001'
const conversationId = '019a1234-1234-7000-8000-000000000002'
let testModuleId = 0

function moduleUrl(source, runId = '') {
  return `data:text/javascript;base64,${Buffer.from(`${source}\n// ${runId}`).toString('base64')}`
}

async function loadRestoreEnvelopePage(existingState) {
  const runId = ++testModuleId
  const state = existingState ?? { messages: new Map(), keys: [], snapshots: [], restores: [], progress: new Map(), ratchet: 0, failDurableWrite: false }
  const modules = {
    '../storage/messages': moduleUrl(`
      export async function getMessage(account, id) { return state.messages.get(id) ?? null }
      export async function getMessageByMessageId(accountId, conversationId, messageId) {
        return [...state.messages.values()].find((row) => row.accountId === accountId && row.conversationId === conversationId && row.messageId === messageId) ?? null
      }
      export async function saveMessage(row) {
        if (state.failDurableWrite) throw new Error('history durable write failed')
        state.messages.set(row.envelopeId, row)
      }
      export const state = globalThis.__historyTestState
    `, runId),
    '../storage/attachments': moduleUrl(`
      export async function setAttachmentKey(...args) { globalThis.__historyTestState.keys.push(args) }
    `, runId),
    './snapshot': moduleUrl(`
      export async function persistSnapshot(accountId) {
        globalThis.__historyTestState.snapshots.push({ accountId, ratchet: globalThis.__historyTestState.ratchet })
      }
    `, runId),
    './historyPersistence': moduleUrl(`
      export async function saveHistoryMessageAndSnapshot(accountId, row, snapshotJson) {
        const state = globalThis.__historyTestState
        if (state.failDurableWrite) throw new Error('history durable write failed')
        state.messages.set(row.envelopeId, row)
        state.snapshots.push({ accountId, ratchet: JSON.parse(snapshotJson).ratchet })
      }
      export async function saveHistoryProgressAndSnapshot(accountId, envelopeId, snapshotJson) {
        const state = globalThis.__historyTestState
        if (state.failDurableWrite) throw new Error('history durable write failed')
        state.progress.set(accountId + ':' + envelopeId, { accountId, envelopeId })
        state.snapshots.push({ accountId, ratchet: JSON.parse(snapshotJson).ratchet })
      }
      export async function hasHistoryProgress(accountId, envelopeId) {
        return globalThis.__historyTestState.progress.has(accountId + ':' + envelopeId)
      }
      export async function saveHistoryAttachmentKeyAndSnapshot(accountId, envelopeId, ...args) {
        const state = globalThis.__historyTestState
        if (state.failDurableWrite) throw new Error('history durable write failed')
        state.keys.push([accountId, ...args.slice(0, -1)])
        state.progress.set(accountId + ':' + envelopeId, { accountId, envelopeId })
        state.snapshots.push({ accountId, ratchet: JSON.parse(args.at(-1)).ratchet })
      }
    `, runId),
    '../wasm': moduleUrl(`
      export async function snapshot() {
        return JSON.stringify({ ratchet: globalThis.__historyTestState.ratchet })
      }
      export async function restore(accountId, json) {
        const state = globalThis.__historyTestState
        state.ratchet = JSON.parse(json).ratchet
        state.restores.push({ accountId, ratchet: state.ratchet })
      }
    `, runId),
    './receive': moduleUrl(`
      export function buildMessageRecord(account, conversationId, envelope, payload, status, timestamp) {
        return { accountId: account.id, conversationId, envelopeId: envelope.envelopeId,
          messageId: payload.message_id, plaintext: payload.text, status, serverTimestamp: timestamp }
      }
      export async function handleEnvelope() { throw new Error('unexpected default decoder') }
    `, runId),
    './receiveQueue': moduleUrl(`
      export function runReceiveWork(_accountId, work) { return work() }
    `, runId),
    '../ws/envelopeTypes': moduleUrl(`
      export const ENVELOPE_TYPE_ATTACHMENT_KEY = 4
      export const ENVELOPE_TYPE_MESSAGE = 1
      export const ENVELOPE_TYPE_SENDER_KEY = 3
      export const ENVELOPE_TYPE_SYNC = 2
    `, runId),
  }
  globalThis.__historyTestState = state
  let source = await readFile(new URL('../src/crypto/httpHistory.ts', import.meta.url), 'utf8')
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText
  for (const [specifier, url] of Object.entries(modules)) {
    source = source.replaceAll(`from '${specifier}'`, `from '${url}'`)
  }
  return { module: await import(moduleUrl(source, runId)), state }
}

function historyRow(envelopeType, envelopeId) {
  return {
    envelopeId, conversationId, recipientDeviceNumber: 3, envelopeType,
    serverTimestamp: 123, senderAccountId: accountId, senderDeviceNumber: 2,
  }
}

test('HTTP history replay restores attachment-key envelopes and snapshots the ratchet state', async () => {
  const { module, state } = await loadRestoreEnvelopePage()
  const row = historyRow(4, 'attachment-envelope')
  const account = { id: accountId, deviceNumber: 3 }

  const restored = await module.restoreEnvelopePage(account, conversationId, [row], async () => {
    state.ratchet++
    return {
      kind: 'attachment_key', identityChanges: [],
      payload: { attachment_id: 'attachment-1', key_hex: 'a'.repeat(64), base_nonce_hex: 'b'.repeat(8), conversation_id: conversationId },
    }
  })

  assert.equal(restored.unavailable, 0)
  assert.deepEqual(state.keys, [[accountId, 'attachment-1', 'a'.repeat(64), 'b'.repeat(8), conversationId]])
  assert.deepEqual(state.snapshots, [{ accountId, ratchet: 1 }])
})

test('HTTP history replay persists a ratchet snapshot after storing a message', async () => {
  const { module, state } = await loadRestoreEnvelopePage()
  const row = historyRow(1, 'message-envelope')
  const account = { id: accountId, deviceNumber: 3 }

  const restored = await module.restoreEnvelopePage(account, conversationId, [row], async () => {
    state.ratchet++
    return { kind: 'message', identityChanges: [], payload: { kind: 'message', message_id: 'message-1', text: 'restored' } }
  })

  assert.equal(restored.unavailable, 0)
  assert.equal(state.messages.has(row.envelopeId), true)
  assert.deepEqual(state.snapshots, [{ accountId, ratchet: 1 }])
})

test('HTTP history replay snapshots sender-key state even without a message row', async () => {
  const { module, state } = await loadRestoreEnvelopePage()
  const row = historyRow(3, 'sender-key-envelope')
  const account = { id: accountId, deviceNumber: 3 }

  const restored = await module.restoreEnvelopePage(account, conversationId, [row], async () => {
    state.ratchet++
    return { kind: 'sender_key', identityChanges: [] }
  })

  assert.equal(restored.ignored, 0)
  assert.deepEqual(state.snapshots, [{ accountId, ratchet: 1 }])
})

test('HTTP history replay retries snapshot persistence for an already stored envelope', async () => {
  const { module, state } = await loadRestoreEnvelopePage()
  const row = historyRow(1, 'stored-envelope')
  const account = { id: accountId, deviceNumber: 3 }
  state.messages.set(row.envelopeId, { ...row, plaintext: 'already stored' })

  const restored = await module.restoreEnvelopePage(account, conversationId, [row], async () => {
    throw new Error('stored envelopes should not be decoded again')
  })

  assert.equal(restored.existing, 1)
  assert.deepEqual(state.snapshots, [{ accountId, ratchet: 0 }])
})

test('HTTP history replay rolls back a failed row and aborts before decrypting later rows', async () => {
  const { module, state } = await loadRestoreEnvelopePage()
  const account = { id: accountId, deviceNumber: 3 }
  const rows = [historyRow(1, 'envelope-1'), historyRow(1, 'envelope-2')]
  rows[1].serverTimestamp++
  state.failDurableWrite = true
  let decoded = 0

  await assert.rejects(module.restoreEnvelopePage(account, conversationId, rows, async () => {
    decoded++
    state.ratchet++
    return { kind: 'message', identityChanges: [], payload: { kind: 'message', message_id: `message-${decoded}`, text: 'restored' } }
  }), /history durable write failed/)

  assert.equal(decoded, 1)
  assert.equal(state.ratchet, 0)
  assert.deepEqual(state.restores, [{ accountId, ratchet: 0 }])
  assert.equal(state.messages.size, 0)
  assert.deepEqual(state.snapshots, [])
})

test('HTTP history replay skips durable attachment and control rows after reload', async () => {
  const firstLoad = await loadRestoreEnvelopePage()
  const account = { id: accountId, deviceNumber: 3 }
  const attachmentRow = historyRow(4, 'attachment-key-envelope')
  const controlRow = historyRow(3, 'sender-key-envelope')
  controlRow.serverTimestamp++
  const rows = [attachmentRow, controlRow]
  let decoded = 0

  await firstLoad.module.restoreEnvelopePage(account, conversationId, rows, async (_account, envelope) => {
    decoded++
    firstLoad.state.ratchet++
    if (envelope.envelopeId === attachmentRow.envelopeId) return {
      kind: 'attachment_key', identityChanges: [],
      payload: { attachment_id: 'attachment-1', key_hex: 'a'.repeat(64), base_nonce_hex: 'b'.repeat(8), conversation_id: conversationId },
    }
    return { kind: 'sender_key', identityChanges: [] }
  })

  const reloaded = await loadRestoreEnvelopePage(firstLoad.state)
  await reloaded.module.restoreEnvelopePage(account, conversationId, rows, async () => {
    throw new Error('durable history rows must be skipped before decrypt')
  })

  assert.equal(decoded, 2)
  assert.equal(firstLoad.state.ratchet, 2)
  assert.deepEqual([...firstLoad.state.progress.keys()].sort(), [
    `${accountId}:attachment-key-envelope`, `${accountId}:sender-key-envelope`,
  ])
  assert.deepEqual(firstLoad.state.snapshots, [
    { accountId, ratchet: 1 },
    { accountId, ratchet: 2 },
  ])
})

test('HTTP history replay rolls back when a control row marker cannot be persisted', async () => {
  const { module, state } = await loadRestoreEnvelopePage()
  const account = { id: accountId, deviceNumber: 3 }
  const row = historyRow(3, 'control-envelope')
  state.failDurableWrite = true

  await assert.rejects(module.restoreEnvelopePage(account, conversationId, [row], async () => {
    state.ratchet++
    return { kind: 'sender_key', identityChanges: [] }
  }), /history durable write failed/)

  assert.equal(state.ratchet, 0)
  assert.deepEqual(state.restores, [{ accountId, ratchet: 0 }])
  assert.equal(state.progress.size, 0)
  assert.deepEqual(state.snapshots, [])
})

test('HTTP history replay keeps logical message deduplication and marks duplicate envelopes', async () => {
  const { module, state } = await loadRestoreEnvelopePage()
  const account = { id: accountId, deviceNumber: 3 }
  const row = historyRow(1, 'duplicate-message-envelope')
  state.messages.set('original-envelope', {
    accountId, conversationId, envelopeId: 'original-envelope', messageId: 'logical-message', plaintext: 'already present',
  })
  let decoded = 0

  await module.restoreEnvelopePage(account, conversationId, [row], async () => {
    decoded++
    state.ratchet++
    return { kind: 'message', identityChanges: [], payload: { kind: 'message', message_id: 'logical-message', text: 'duplicate' } }
  })
  await module.restoreEnvelopePage(account, conversationId, [row], async () => {
    throw new Error('duplicate envelope should be skipped after durable progress was written')
  })

  assert.equal(decoded, 1)
  assert.equal(state.ratchet, 1)
  assert.equal(state.progress.has(`${accountId}:${row.envelopeId}`), true)
  assert.equal(state.messages.size, 1)
})
