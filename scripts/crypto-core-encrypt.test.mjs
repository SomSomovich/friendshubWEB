/** Run: node --import tsx --test scripts/crypto-core-encrypt.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'

let runId = 0

function moduleUrl(source) {
  return `data:text/javascript;base64,${Buffer.from(`${source}\n// ${++runId}`).toString('base64')}`
}

async function loadEnvelopes(stubs) {
  let source = await readFile(new URL('../src/crypto/envelopes.ts', import.meta.url), 'utf8')
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText
  for (const [specifier, stub] of Object.entries(stubs)) {
    source = source.replaceAll(`from '${specifier}'`, `from '${moduleUrl(stub)}'`)
  }
  return import(moduleUrl(source))
}

test('per-device session setup and encryption are delegated to friendshub-core', async () => {
  const calls = []
  const module = await loadEnvelopes({
    '../api/devices': 'export async function listPeerDevices() { return [] }',
    '../api/errors': 'export class ApiError extends Error {}',
    '../storage/devices_cache': `
      export async function getCachedDevices() { return null }
      export async function putCachedDevices() {}
    `,
    '../utils/time': 'export function nowSeconds() { return 123 }',
    '../utils/uuid': 'export function uuidV7() { return "envelope-id" }',
    '../api/coreClient': `export async function callCoreApi(operation, args, options) {
      calls.push({ operation, args, options })
      return { ciphertextHex: 'ciphertext', isPrekeyMessage: true }
    }`,
  })
  globalThis.calls = calls
  const account = { id: 'account-id', deviceNumber: 7, sessionToken: 'token' }

  assert.deepEqual(
    await module.encryptForDevice(account, 'peer-id', 9, '7061796c6f6164'),
    { ciphertextHex: 'ciphertext', isPrekeyMessage: true },
  )
  assert.deepEqual(calls, [{
    operation: 'encryptForDevice',
    args: ['account-id', 'peer-id', 9, 7, '7061796c6f6164'],
    options: { account },
  }])
})
