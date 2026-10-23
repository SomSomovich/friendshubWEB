/** Run: node --import tsx --test scripts/concurrent-storage-regressions.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'

let moduleId = 0
function moduleUrl(source) {
  return `data:text/javascript;base64,${Buffer.from(`${source}\n// ${++moduleId}`).toString('base64')}`
}

async function loadWithSettings(path, extraImports = {}) {
  const state = { values: new Map(), readCount: 0, releaseReads: null, tail: Promise.resolve() }
  const readBarrier = new Promise((resolve) => { state.releaseReads = resolve })
  const settings = moduleUrl(`
    export async function getSetting(key) {
      const value = globalThis.__storageTestState.values.get(key) ?? null
      const state = globalThis.__storageTestState
      state.readCount++
      if (state.readCount <= 2) {
        if (state.readCount === 2) state.releaseReads()
        await globalThis.__storageTestReadBarrier
      }
      return value
    }
    export async function setSetting(key, value) { globalThis.__storageTestState.values.set(key, value) }
    export async function updateSetting(key, update) {
      const state = globalThis.__storageTestState
      const next = state.tail.then(() => {
        const current = state.values.get(key) ?? null
        const value = update(current)
        if (value === null) state.values.delete(key)
        else state.values.set(key, value)
      })
      state.tail = next.catch(() => {})
      return next
    }
  `)
  globalThis.__storageTestState = state
  globalThis.__storageTestReadBarrier = readBarrier
  let source = await readFile(new URL(path, import.meta.url), 'utf8')
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText
  source = source.replaceAll("from './settings'", `from '${settings}'`)
  for (const [specifier, stub] of Object.entries(extraImports)) {
    source = source.replaceAll(`from '${specifier}'`, `from '${moduleUrl(stub)}'`)
  }
  return { module: await import(moduleUrl(source)), state }
}

test('concurrent temporary-room expiry writes retain both entries', async () => {
  const { module, state } = await loadWithSettings('../src/storage/temporaryRooms.ts')
  await Promise.all([
    module.rememberTemporaryRoomExpiry('account-1', 'room-1', 100),
    module.rememberTemporaryRoomExpiry('account-1', 'room-2', 200),
  ])
  const stored = JSON.parse(state.values.get('temporary_room_expirations:account-1'))
  assert.deepEqual(stored, { 'room-1': 100, 'room-2': 200 })
})

test('concurrent direct-conversation identity writes retain both peer mappings', async () => {
  const { module, state } = await loadWithSettings('../src/storage/read_state.ts', {
    '../utils/time': 'export function nowSeconds() { return 1 }',
  })
  await Promise.all([
    module.rememberPeer('account-1', 'conversation-1', 'peer-1'),
    module.rememberPeer('account-1', 'conversation-2', 'peer-2'),
  ])
  const stored = JSON.parse(state.values.get('conversation_peers:account-1'))
  assert.deepEqual(stored, { 'conversation-1': 'peer-1', 'conversation-2': 'peer-2' })
})

test('read markers never move backward when a later update carries an older timestamp', async () => {
  const { module, state } = await loadWithSettings('../src/storage/read_state.ts', {
    '../utils/time': 'export function nowSeconds() { return 1 }',
  })
  await module.markConversationRead('account-1', 'conversation-1', 500)
  await module.markConversationRead('account-1', 'conversation-1', 450)

  const stored = JSON.parse(state.values.get('read_state:account-1'))
  assert.deepEqual(stored, { 'conversation-1': 500 })
})
