/** Run: node --import tsx --test scripts/crypto-message-payload.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'

let runId = 0

function moduleUrl(source) {
  return `data:text/javascript;base64,${Buffer.from(`${source}\n// ${++runId}`).toString('base64')}`
}

async function loadPayloads(stubs) {
  let source = await readFile(new URL('../src/crypto/payloads.ts', import.meta.url), 'utf8')
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText
  for (const [specifier, stub] of Object.entries(stubs)) {
    source = source.replaceAll(`from '${specifier}'`, `from '${moduleUrl(stub)}'`)
  }
  return import(moduleUrl(source))
}

test('message payload encoding delegates the complete draft to friendshub-core', async () => {
  const calls = []
  const module = await loadPayloads({
    '../utils/hex': 'export function utf8ToHex(value) { return Buffer.from(value).toString("hex") }',
    '../utils/polls': 'export function parsePollMetadata() { return null }',
    '../api/coreClient': `export async function callCoreApi(operation, args) {
      calls.push({ operation, args })
      return '726573742d77697265'
    }`,
  })
  globalThis.calls = calls

  const draft = {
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
  }

  assert.equal(await module.encodeMessagePayload('stable-message-id', draft, 123), '726573742d77697265')
  assert.deepEqual(calls, [{
    operation: 'buildMessagePayload',
    args: ['stable-message-id', draft, 123],
  }])
})
