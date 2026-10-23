import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'

let moduleId = 0

function moduleUrl(source) {
  return `data:text/javascript;base64,${Buffer.from(`${source}\n// ${++moduleId}`).toString('base64')}`
}

async function loadSource(path, stubs) {
  let source = await readFile(new URL(path, import.meta.url), 'utf8')
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText
  for (const [specifier, stub] of Object.entries(stubs)) {
    source = source.replaceAll(`from '${specifier}'`, `from '${moduleUrl(stub)}'`)
  }
  return import(moduleUrl(source))
}

test('attachment key send rejects an account switch during encryption without using the new socket or losing the key', async () => {
  const state = {
    activeAccountId: 'account-a',
    uploads: { 'account-a': 0, 'account-b': 0 },
    preparedPayloads: [],
    snapshots: 0,
  }
  const module = await loadSource('../src/crypto/attachments.ts', {
    '../api/attachments': `
      export async function claimAttachment() {}
      export async function fetchAttachmentChunk() { return new Uint8Array() }
      export async function finalizeAttachment() {}
      export async function getAttachmentChunks() { return { chunks: [] } }
      export async function initAttachment() { return { uploads: [], chunkCount: 0, attachmentId: 'id' } }
      export async function putAttachmentChunk() {}
      export async function recommendChunkSize() { return { chunkSize: 1024 } }
    `,
    '../api/errors': 'export class ApiError extends Error {}',
    '../storage/attachments': 'export async function saveAttachment() {}',
    '../utils/bytes': 'export function asBinaryPayload(value) { return value }',
    '../utils/hex': 'export function utf8ToHex(value) { return value }',
    '../wasm': `
      export async function generateAttachmentKey() { return { keyHex: 'key-a', baseNonceHex: 'nonce-a' } }
      export async function openChunk() { return new Uint8Array() }
      export async function sealChunk() { return new Uint8Array() }
    `,
    '../ws/activeClient': `
      export function requireActiveClient() {
        return { uploadEnvelopes: async () => { state.uploads[state.activeAccountId]++ } }
      }
      export function requireActiveClientForAccount(accountId) {
        if (accountId !== state.activeAccountId) throw new Error('active websocket belongs to another account')
        return requireActiveClient()
      }
    `,
    '../ws/envelopeTypes': 'export const ENVELOPE_TYPE_ATTACHMENT_KEY = 8',
    './envelopes': `
      export function buildEnvelope(value) { return value }
      export async function encryptForDevice(_account, _recipient, _device, payload) {
        state.preparedPayloads.push(JSON.parse(payload))
        state.activeAccountId = 'account-b'
        return { isPrekeyMessage: false, ciphertextHex: 'ciphertext' }
      }
      export async function resolvePeerDevices() { return [{ deviceNumber: 2 }] }
    `,
    './snapshot': 'export async function persistSnapshot() { state.snapshots++ }',
  })
  globalThis.state = state
  const attachment = {
    id: 'attachment-a',
    accountId: 'account-a',
    conversationId: 'conversation-a',
    keyHex: 'key-a',
    baseNonceHex: 'nonce-a',
  }

  await assert.rejects(
    module.sendAttachmentKey({ id: 'account-a', deviceNumber: 1 }, 'peer-a', attachment, 'conversation-a'),
    /active websocket belongs to another account/u,
  )
  assert.deepEqual(state.uploads, { 'account-a': 0, 'account-b': 0 })
  assert.deepEqual(state.preparedPayloads[0], {
    kind: 'attachment_key',
    attachment_id: 'attachment-a',
    key_hex: 'key-a',
    base_nonce_hex: 'nonce-a',
    conversation_id: 'conversation-a',
  })
  assert.equal(state.snapshots, 0)
  assert.equal(attachment.keyHex, 'key-a')
  assert.equal(attachment.baseNonceHex, 'nonce-a')
})

test('every auxiliary envelope send is bound to the account that prepared its envelopes', async () => {
  const paths = [
    '../src/attachments/send.ts',
    '../src/crypto/messageActions.ts',
    '../src/crypto/groups.ts',
    '../src/crypto/pollCrypto.ts',
    '../src/crypto/attachments.ts',
  ]

  const sources = await Promise.all(paths.map((path) => readFile(new URL(path, import.meta.url), 'utf8')))
  for (const source of sources) {
    assert.match(source, /requireActiveClientForAccount\(account\.id\)\.uploadEnvelopes\(/u)
  }
})
