/** Run: node --import tsx scripts/history-sync-regressions.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'
import { clearHistoryFragments, historyChunks } from '../src/crypto/historyProtocol.ts'

const accountId = '019a1234-1234-7000-8000-000000000001'
const conversationId = '019a1234-1234-7000-8000-000000000002'
const transferId = '019a1234-1234-7000-8000-000000000003'
let testModuleId = 0

function moduleUrl(source, runId = '') {
  return `data:text/javascript;base64,${Buffer.from(`${source}\n// ${runId}`).toString('base64')}`
}

async function loadHistorySync() {
  const runId = ++testModuleId
  const state = { messages: [], failMessageWrites: 0, touches: [] }
  const modules = {
    '../api/devices': moduleUrl('export async function listOwnDevices() { return [] }', runId),
    '../api/conversations': moduleUrl('export async function listConversations() { return [] }', runId),
    '../storage/devices_cache': moduleUrl('export async function putCachedDevices() {}', runId),
    '../storage/attachments': moduleUrl(`
      export async function getAttachment() { return null }
      export async function saveAttachment() {}
    `, runId),
    '../storage/conversations': moduleUrl(`
      export async function getConversation() { return { id: '${conversationId}', kind: 'direct' } }
    `, runId),
    '../storage/messages': moduleUrl(`
      export async function getHistoryMessagePage() { return [] }
      export async function getMessageByMessageId(_accountId, _conversationId, messageId) {
        return globalThis.__historySyncState.messages.find((message) => message.messageId === messageId) ?? null
      }
      export async function saveMessage(message) {
        const state = globalThis.__historySyncState
        if (state.failMessageWrites > 0) {
          state.failMessageWrites--
          throw new Error('temporary history IndexedDB failure')
        }
        state.messages.push(message)
      }
    `, runId),
    '../state/historySyncStore': moduleUrl(`
      export const useHistorySyncStore = {
        getState() {
          return { touch: (...args) => globalThis.__historySyncState.touches.push(args) }
        },
      }
    `, runId),
    '../utils/time': moduleUrl('export function nowSeconds() { return 123 }', runId),
    '../utils/uuid': moduleUrl(`
      export function isUuid(value) { return typeof value === 'string' && /^[0-9a-f-]{36}$/i.test(value) }
      export function uuidV7() { return '019a1234-1234-7000-8000-000000000099' }
    `, runId),
    '../ws/envelopeTypes': moduleUrl('export const ENVELOPE_TYPE_SYNC = 2', runId),
    './envelopes': moduleUrl('export async function pairwise() { return {} }', runId),
    './historyProtocol': new URL('../src/crypto/historyProtocol.ts', import.meta.url).href,
    './payloads': moduleUrl(`
      export function encodePayload(value) { return value }
      export function isRecord(value) { return typeof value === 'object' && value !== null && !Array.isArray(value) }
      export function parseKnownPayload(value) {
        if (!isRecord(value) || value.kind !== 'message' || typeof value.message_id !== 'string' || typeof value.text !== 'string') return null
        return { kind: 'message', message_id: value.message_id, text: value.text,
          created_at: value.created_at, attachment_ids: value.attachment_ids ?? [], reply_to: null, forward_from: null }
      }
      export function toDomainForward() { return null }
      export function toDomainReply() { return null }
      export function toWireForward() { return null }
      export function toWireReply() { return null }
    `, runId),
    '../utils/polls': moduleUrl('export function parsePollMetadata() { return null }', runId),
    './snapshot': moduleUrl('export async function persistSnapshot() {}', runId),
  }
  globalThis.__historySyncState = state
  let source = await readFile(new URL('../src/crypto/historySync.ts', import.meta.url), 'utf8')
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText
  for (const [specifier, url] of Object.entries(modules)) {
    source = source.replaceAll(`from '${specifier}'`, `from '${url}'`)
  }
  return { module: await import(moduleUrl(source, runId)), state }
}

function makeEnvelope(sourceDeviceNumber = 2) {
  return {
    senderAccountId: accountId,
    recipientAccountId: accountId,
    senderDeviceNumber: sourceDeviceNumber,
    conversationId,
  }
}

function validMessageItem(messageId, senderAccountId = accountId) {
  return {
    message: { kind: 'message', message_id: messageId, text: `text:${messageId}`, created_at: 100, attachment_ids: [] },
    sender_account_id: senderAccountId,
    sender_device_number: 2,
    server_timestamp: 123,
    edited_at: null,
    reactions: [],
  }
}

test('transient history message persistence failure retains the complete assembly for retry', async () => {
  clearHistoryFragments(accountId)
  const { module, state } = await loadHistorySync()
  state.failMessageWrites = 1
  const chunk = historyChunks(transferId, conversationId, 'message', 'message-retry', validMessageItem('message-retry'))[0]
  const envelope = makeEnvelope()

  await assert.rejects(module.receiveHistoryChunk({ id: accountId, deviceNumber: 3 }, envelope, chunk), /temporary history IndexedDB failure/)
  const imported = await module.receiveHistoryChunk({ id: accountId, deviceNumber: 3 }, envelope, chunk)

  assert.equal(imported.length, 1)
  assert.equal(state.messages.length, 1)
  assert.equal(state.messages[0].messageId, 'message-retry')
})

test('terminal history message validation failures release completed assemblies', async () => {
  clearHistoryFragments(accountId)
  const { module, state } = await loadHistorySync()
  const envelope = makeEnvelope()

  for (let index = 0; index < 32; index++) {
    const messageId = `invalid-message-${index}`
    const chunk = historyChunks(transferId, conversationId, 'message', messageId,
      validMessageItem(messageId, 'not-a-uuid'))[0]
    await assert.rejects(module.receiveHistoryChunk({ id: accountId, deviceNumber: 3 }, envelope, chunk), /invalid history message/)
  }

  const valid = historyChunks(transferId, conversationId, 'message', 'valid-after-invalid',
    validMessageItem('valid-after-invalid'))[0]
  const imported = await module.receiveHistoryChunk({ id: accountId, deviceNumber: 3 }, envelope, valid)
  assert.equal(imported.length, 1)
  assert.equal(state.messages.length, 1)
})
