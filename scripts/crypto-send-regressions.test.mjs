/** Run: node --import tsx --test scripts/crypto-send-regressions.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'

const account = { id: 'account-1', deviceNumber: 3, sessionToken: 'token' }
const conversationId = 'conversation-1'
let runId = 0

function moduleUrl(source) {
  return `data:text/javascript;base64,${Buffer.from(`${source}\n// ${++runId}`).toString('base64')}`
}

async function loadSource(path, stubs) {
  let source = await readFile(new URL(path, import.meta.url), 'utf8')
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText
  for (const [specifier, stub] of Object.entries(stubs)) {
    source = source.replaceAll(`from '${specifier}'`, `from '${moduleUrl(stub)}` + "'")
  }
  return import(moduleUrl(source))
}

test('group send rejects when only sender-device copies can be created', async () => {
  const state = { uploads: 0, envelope: 0 }
  const module = await loadSource('../src/crypto/send.ts', {
    '../api/conversations': 'export async function getConversation() { return { members: [] } }',
    '../api/saved': 'export async function getSavedConversation() { return { conversationId } }',
    '../storage/messages': 'export async function saveMessage() {}',
    '../utils/time': 'export function nowSeconds() { return 100 }',
    '../utils/uuid': 'export function uuidV7() { return "message-id" }',
    '../wasm': 'export async function groupEncrypt() { return "cipher" }',
    '../ws/activeClient': `export function requireActiveClient() { return {
      uploadEnvelopesAndWaitForReceipt: async () => { state.uploads++; return 123 },
      uploadEnvelopes: async () => {},
    } }
    export function requireActiveClientForAccount() { return requireActiveClient() }`,
    '../ws/envelopeTypes': 'export const ENVELOPE_TYPE_MESSAGE = 1',
    './envelopes': `
      export function buildEnvelope(value) { return { ...value, envelopeId: "envelope-" + ++state.envelope } }
      export async function pairwiseFanout(_account, recipient) {
        return recipient === account.id
          ? { envelopes: [{ envelopeId: 'self-copy' }], unreachable: [], cause: null }
          : { envelopes: [], unreachable: [], cause: null }
      }
      export async function pairwiseFanoutOrThrow() { return [] }
      export async function resolveOwnOtherDevices() { return [{ deviceNumber: 9 }] }
      export async function resolvePeerDevices() { return [] }
    `,
    './groups': `
      export async function ensureSenderKeyDistributed() {}
      export async function resolveGroupMemberAccounts() { return ['peer-1'] }
    `,
    './payloads': `
      export function encodePayload(value) { return JSON.stringify(value) }
      export function toWireForward(value) { return value ?? null }
      export function toWireReply(value) { return value ?? null }
    `,
    './snapshot': 'export async function persistSnapshot() {}',
  })
  globalThis.account = account
  globalThis.state = state
  await assert.rejects(module.sendGroupMessage(account, conversationId, { text: 'hello' }), /no active member devices/u)
  assert.equal(state.uploads, 0)
})

test('send checks the socket account again after asynchronous encryption', async () => {
  const state = { uploads: 0, activeAccountId: 'another-account' }
  const module = await loadSource('../src/crypto/send.ts', {
    '../api/conversations': 'export async function getConversation() { return { members: [] } }',
    '../api/saved': 'export async function getSavedConversation() { return { conversationId } }',
    '../storage/messages': 'export async function saveMessage() {}',
    '../utils/time': 'export function nowSeconds() { return 100 }',
    '../utils/uuid': 'export function uuidV7() { return "message-id" }',
    '../wasm': 'export async function groupEncrypt() { return "cipher" }',
    '../ws/activeClient': `export function requireActiveClient() { return {
      uploadEnvelopesAndWaitForReceipt: async () => { state.uploads++; return 123 },
    } }
    export function requireActiveClientForAccount(accountId) {
      if (accountId !== state.activeAccountId) throw new Error('no active connection for account')
      return requireActiveClient()
    }`,
    '../ws/envelopeTypes': 'export const ENVELOPE_TYPE_MESSAGE = 1',
    './envelopes': `
      export function buildEnvelope(value) { return { ...value, envelopeId: "peer-envelope" } }
      export async function pairwiseFanout() { return { envelopes: [], unreachable: [], cause: null } }
      export async function pairwiseFanoutOrThrow() { return [{ envelopeId: 'peer-envelope' }] }
      export async function resolveOwnOtherDevices() { return [] }
      export async function resolvePeerDevices() { return [{ deviceNumber: 9 }] }
    `,
    './groups': `
      export async function ensureSenderKeyDistributed() {}
      export async function resolveGroupMemberAccounts() { return ['peer-1'] }
    `,
    './payloads': `
      export function encodePayload(value) { return JSON.stringify(value) }
      export function toWireForward(value) { return value ?? null }
      export function toWireReply(value) { return value ?? null }
    `,
    './snapshot': 'export async function persistSnapshot() {}',
  })
  globalThis.account = account
  globalThis.state = state

  await assert.rejects(
    module.sendMessage(account, { conversationId, peerAccountId: 'peer-1' }, { text: 'hello' }),
    /no active connection for account/u,
  )
  assert.equal(state.uploads, 0)
})

test('message actions reject zero peer-device delivery even when self copies exist', async () => {
  const state = { uploads: 0 }
  const module = await loadSource('../src/crypto/messageActions.ts', {
    '../api/conversations': `export async function getConversation() { return { members: ['account-1', 'peer-1'] } }`,
    '../utils/time': 'export function nowSeconds() { return 100 }',
    '../ws/activeClient': `export function requireActiveClient() { return { uploadEnvelopes: async () => { state.uploads++ } } }
      export function requireActiveClientForAccount() { return requireActiveClient() }`,
    '../ws/envelopeTypes': `export const ENVELOPE_TYPE_DELETE = 5; export const ENVELOPE_TYPE_EDIT = 6; export const ENVELOPE_TYPE_REACTION = 7`,
    './envelopes': `
      export async function resolvePeerDevices() { return [] }
      export async function pairwiseFanout() { return { envelopes: [], unreachable: [], cause: null } }
    `,
    './payloads': 'export function encodePayload(value) { return JSON.stringify(value) }',
    './send': 'export async function ownDeviceCopies() { return [{ envelopeId: "self-copy" }] }',
    './snapshot': 'export async function persistSnapshot() {}',
  })
  globalThis.state = state
  const message = { messageId: 'message-1', conversationId, senderAccountId: account.id }
  await assert.rejects(module.sendMessageAction(account, message, { kind: 'delete' }), /no active recipient devices/u)
  assert.equal(state.uploads, 0)
})
