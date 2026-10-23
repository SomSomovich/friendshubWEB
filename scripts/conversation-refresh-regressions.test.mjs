/** Run: node --import tsx --test scripts/conversation-refresh-regressions.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { requestConversationIfUnknown } from '../src/state/conversationRefresh.ts'

const accountId = 'account-1'
const conversationId = 'conversation-1'

test('unknown-conversation refresh settles before notification lookup can run', async () => {
  let finishLoad
  const store = {
    state: { conversations: [], error: null },
    getState() {
      return { ...this.state, actions: { loadConversations: () => new Promise((resolve) => { finishLoad = resolve }) } }
    },
  }
  const requested = new Set()
  let announced = false
  const handled = (async () => {
    await requestConversationIfUnknown(store, accountId, conversationId, requested)
    announced = store.state.conversations.some((entry) => entry.id === conversationId)
  })()
  await Promise.resolve()
  assert.equal(announced, false)
  store.state.conversations = [{ id: conversationId }]
  finishLoad()
  await handled
  assert.equal(announced, true)
})

test('the websocket delivery handler awaits conversation refresh before announcement', async () => {
  const source = await readFile(new URL('../src/state/wsBridge.ts', import.meta.url), 'utf8')
  const refresh = source.indexOf('await requestConversationIfUnknown(store, account.id, envelope.conversationId')
  const announce = source.indexOf('await announceMessage(store, account, envelope)', refresh)
  assert.ok(refresh >= 0 && announce > refresh)
})

test('a failed unknown-conversation refresh releases its key so the next envelope retries', async () => {
  let attempts = 0
  const store = {
    state: { conversations: [], error: null },
    getState() {
      return {
        ...this.state,
        actions: {
          async loadConversations() {
            attempts++
            if (attempts === 1) store.state.error = 'temporary failure'
            else {
              store.state.error = null
              store.state.conversations = [{ id: conversationId }]
            }
          },
        },
      }
    },
  }
  const requested = new Set()
  await requestConversationIfUnknown(store, accountId, conversationId, requested)
  assert.equal(requested.size, 0)
  await requestConversationIfUnknown(store, accountId, conversationId, requested)
  assert.equal(attempts, 2)
})
