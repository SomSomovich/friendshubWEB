/** Run: node --import tsx --test scripts/outbox-expiry-regressions.test.mjs */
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

test('expired-conversation cleanup removes its queued outbox entries', async () => {
  const events = []
  const module = await loadSource('../src/state/expiredConversation.ts', {
    '../api/folders': 'export async function listFolders() { return [] } export async function removeConversationFromFolder() {}',
    '../storage/conversations': 'export async function deleteConversationLocally(accountId, conversationId) { globalThis.__expiryEvents.push(["delete", accountId, conversationId]) }',
    '../storage/temporaryRooms': 'export async function forgetTemporaryRoomExpiry() {}',
    './outbox': 'export async function removeConversationFromOutbox(accountId, conversationId) { globalThis.__expiryEvents.push(["outbox", accountId, conversationId]) }',
  })
  globalThis.__expiryEvents = events
  const store = {
    getState: () => ({ actions: { dropConversationMessages() {}, async loadConversations() {} } }),
    setState() {},
  }
  await module.cleanupExpiredConversation({ id: 'account-1' }, store, 'expired-room')
  assert.ok(events.some((event) => event[0] === 'outbox' && event[1] === 'account-1' && event[2] === 'expired-room'))
})

test('outbox expiration removes only entries for the expired conversation', async () => {
  const settings = moduleUrl(`
    const values = new Map()
    export async function getSetting(key) { return values.get(key) ?? null }
    export async function updateSetting(key, update) {
      const next = update(values.get(key) ?? null)
      if (next === null) values.delete(key)
      else values.set(key, next)
    }
    export const stored = values
  `)
  const time = moduleUrl('export function nowSeconds() { return 10 }')
  const database = moduleUrl('export async function openDatabase() { throw new Error("not used") }')
  let source = await readFile(new URL('../src/state/outbox.ts', import.meta.url), 'utf8')
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText
  source = source.replaceAll("from '../storage/settings'", `from '${settings}'`)
    .replaceAll("from '../utils/time'", `from '${time}'`)
    .replaceAll("from '../storage/db'", `from '${database}'`)
  const module = await import(moduleUrl(source))
  await module.enqueue('account-1', { id: 'expired-item', conversationId: 'expired-room', plaintext: 'stale', createdAt: 1 })
  await module.enqueue('account-1', { id: 'valid-item', conversationId: 'valid-room', plaintext: 'send me', createdAt: 2 })

  await module.removeConversationFromOutbox('account-1', 'expired-room')

  assert.deepEqual(await module.listOutbox('account-1'), [{
    id: 'valid-item', conversationId: 'valid-room', plaintext: 'send me', createdAt: 2, queuedAt: 10,
  }])
})
