/** Run: node --import tsx scripts/history-persistence-regressions.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'

let testModuleId = 0

function moduleUrl(source, runId = '') {
  return `data:text/javascript;base64,${Buffer.from(`${source}\n// ${runId}`).toString('base64')}`
}

async function loadHistoryPersistence() {
  const runId = ++testModuleId
  const state = {
    messages: new Map(),
    attachments: new Map(),
    cryptoState: new Map(),
    historyProgress: new Map(),
    transactions: [],
    failOnStore: null,
    lockCalls: 0,
  }
  const keyOf = (key) => JSON.stringify(key)
  const stores = () => ({
    messages: state.messages,
    attachments: state.attachments,
    crypto_state: state.cryptoState,
    history_progress: state.historyProgress,
  })
  const database = {
    async get(name, key) {
      return stores()[name].get(keyOf(key))
    },
    transaction(names) {
      const transactionStores = Array.isArray(names) ? names : [names]
      state.transactions.push(transactionStores)
      const pending = new Map(transactionStores.map((name) => [name, new Map()]))
      let failure = null
      let donePromise
      const transaction = {
        objectStore(name) {
          if (!pending.has(name)) throw new Error(`store ${name} is outside transaction`)
          return {
            async get(key) {
              return stores()[name].get(keyOf(key)) ?? null
            },
            async put(record) {
              if (state.failOnStore === name) {
                failure = new Error(`simulated ${name} write failure`)
                throw failure
              }
              const key = name === 'messages' ? record.envelopeId
                : name === 'attachments' ? [record.accountId, record.id]
                  : name === 'history_progress' ? [record.accountId, record.envelopeId]
                    : record.accountId
              pending.get(name).set(keyOf(key), record)
            },
          }
        },
      }
      Object.defineProperty(transaction, 'done', {
        get() {
          if (!donePromise) {
            donePromise = Promise.resolve().then(() => {
              if (failure) throw failure
              for (const [name, values] of pending) {
                for (const [key, value] of values) stores()[name].set(key, value)
              }
            })
          }
          return donePromise
        },
      })
      return transaction
    },
  }
  const modules = {
    '../utils/time': moduleUrl(`export function nowMillis() { return 77 }`, runId),
    '../storage/crypto_state': moduleUrl(`
      export async function withCryptoLock(_accountId, operation) {
        globalThis.__historyPersistenceState.lockCalls++
        return operation()
      }
    `, runId),
    '../storage/db': moduleUrl(`
      export async function openDatabase() { return globalThis.__historyPersistenceDatabase }
    `, runId),
  }
  globalThis.__historyPersistenceState = state
  globalThis.__historyPersistenceDatabase = database
  let source = await readFile(new URL('../src/crypto/historyPersistence.ts', import.meta.url), 'utf8')
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText
  for (const [specifier, url] of Object.entries(modules)) {
    source = source.replaceAll(`from '${specifier}'`, `from '${url}'`)
  }
  return { module: await import(moduleUrl(source, runId)), state }
}

test('history message and crypto snapshot commit in one IndexedDB transaction', async () => {
  const { module, state } = await loadHistoryPersistence()
  const message = { accountId: 'account', envelopeId: 'envelope-1', plaintext: 'restored' }

  await module.saveHistoryMessageAndSnapshot('account', message, '{"ratchet":1}')

  assert.deepEqual(state.transactions, [['messages', 'crypto_state']])
  assert.equal(state.messages.get('"envelope-1"'), message)
  assert.deepEqual(state.cryptoState.get('"account"'), { accountId: 'account', json: '{"ratchet":1}', updatedAt: 77 })
  assert.equal(state.lockCalls, 1)
})

test('failed history snapshot write leaves the message row uncommitted', async () => {
  const { module, state } = await loadHistoryPersistence()
  state.failOnStore = 'crypto_state'
  const message = { accountId: 'account', envelopeId: 'envelope-2', plaintext: 'restored' }

  await assert.rejects(module.saveHistoryMessageAndSnapshot('account', message, '{"ratchet":2}'), /simulated crypto_state write failure/)

  assert.deepEqual(state.transactions, [['messages', 'crypto_state']])
  assert.equal(state.messages.size, 0)
  assert.equal(state.cryptoState.size, 0)
})

test('history progress marker and crypto snapshot commit in one IndexedDB transaction', async () => {
  const { module, state } = await loadHistoryPersistence()

  await module.saveHistoryProgressAndSnapshot('account', 'envelope-control', '{"ratchet":4}')

  assert.deepEqual(state.transactions, [['history_progress', 'crypto_state']])
  assert.deepEqual(state.historyProgress.get(JSON.stringify(['account', 'envelope-control'])), {
    accountId: 'account', envelopeId: 'envelope-control',
  })
  assert.deepEqual(state.cryptoState.get('"account"'), { accountId: 'account', json: '{"ratchet":4}', updatedAt: 77 })
  assert.equal(await module.hasHistoryProgress('account', 'envelope-control'), true)
  assert.equal(await module.hasHistoryProgress('account', 'unseen-envelope'), false)
})

test('failed history progress marker write leaves both marker and snapshot uncommitted', async () => {
  const { module, state } = await loadHistoryPersistence()
  state.failOnStore = 'history_progress'

  await assert.rejects(module.saveHistoryProgressAndSnapshot('account', 'envelope-control', '{"ratchet":5}'), /simulated history_progress write failure/)

  assert.deepEqual(state.transactions, [['history_progress', 'crypto_state']])
  assert.equal(state.historyProgress.size, 0)
  assert.equal(state.cryptoState.size, 0)
})

test('history attachment key and snapshot commit together while preserving cached metadata', async () => {
  const { module, state } = await loadHistoryPersistence()
  const existing = {
    id: 'attachment', accountId: 'account', conversationId: 'conversation', totalSize: 123,
    chunkCount: 4, kind: 'attachment', keyHex: null, baseNonceHex: null,
    contentType: 'image/png', fileName: 'photo.png', localPath: '/cached/photo.png',
  }
  state.attachments.set(JSON.stringify(['account', 'attachment']), existing)

  await module.saveHistoryAttachmentKeyAndSnapshot('account', 'envelope-attachment', 'attachment', 'a'.repeat(64), 'b'.repeat(8), 'conversation', '{"ratchet":3}')

  assert.deepEqual(state.transactions, [['attachments', 'crypto_state', 'history_progress']])
  assert.deepEqual(state.attachments.get(JSON.stringify(['account', 'attachment'])), {
    ...existing, keyHex: 'a'.repeat(64), baseNonceHex: 'b'.repeat(8),
  })
  assert.deepEqual(state.cryptoState.get('"account"'), { accountId: 'account', json: '{"ratchet":3}', updatedAt: 77 })
  assert.deepEqual(state.historyProgress.get(JSON.stringify(['account', 'envelope-attachment'])), {
    accountId: 'account', envelopeId: 'envelope-attachment',
  })
})

test('replayed history attachment key preserves an existing key while atomically saving progress and snapshot', async () => {
  const { module, state } = await loadHistoryPersistence()
  const existing = {
    id: 'attachment', accountId: 'account', conversationId: 'conversation', totalSize: 123,
    chunkCount: 4, kind: 'attachment', keyHex: 'existing-key', baseNonceHex: 'existing-nonce',
    contentType: 'image/png', fileName: 'photo.png', localPath: '/cached/photo.png',
  }
  state.attachments.set(JSON.stringify(['account', 'attachment']), existing)

  await module.saveHistoryAttachmentKeyAndSnapshot(
    'account', 'envelope-attachment-replay', 'attachment', 'replacement-key', 'replacement-nonce',
    'conversation', '{"ratchet":6}',
  )

  assert.deepEqual(state.transactions, [['attachments', 'crypto_state', 'history_progress']])
  assert.deepEqual(state.attachments.get(JSON.stringify(['account', 'attachment'])), existing)
  assert.deepEqual(state.cryptoState.get('"account"'), { accountId: 'account', json: '{"ratchet":6}', updatedAt: 77 })
  assert.deepEqual(state.historyProgress.get(JSON.stringify(['account', 'envelope-attachment-replay'])), {
    accountId: 'account', envelopeId: 'envelope-attachment-replay',
  })
})
