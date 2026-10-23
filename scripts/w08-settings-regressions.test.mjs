import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'

async function loadPureFunction(path, name) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8')
  const declaration = source.match(new RegExp(`function ${name}\\([\\s\\S]*?\\n\\}`))?.[0]
  assert.ok(declaration, `expected ${name} to be defined in ${path}`)
  const javascript = ts.transpileModule(declaration, {
    compilerOptions: { target: ts.ScriptTarget.ES2022 },
  }).outputText
  return new Function(`${javascript}\nreturn ${name}`)()
}

test('history sync is unavailable when every conversation is a channel', async () => {
  const syncableConversationIds = await loadPureFunction(
    '../src/components/settings/HistorySyncPanel.tsx',
    'syncableConversationIds',
  )
  assert.deepEqual(syncableConversationIds([
    { id: 'channel-a', kind: 'channel' },
    { id: 'channel-b', kind: 'channel' },
  ]), [])
  assert.deepEqual(syncableConversationIds([
    { id: 'channel-a', kind: 'channel' },
    { id: 'group-a', kind: 'group' },
  ]), ['group-a'])

  const panel = await readFile(new URL('../src/components/settings/HistorySyncPanel.tsx', import.meta.url), 'utf8')
  assert.match(panel, /disabled=\{!target\s*\|\|\s*syncableIds\.length\s*===\s*0\}/)
  assert.match(panel, /syncableIds\.length\s*===\s*0[\s\S]*?historySync\.noSyncableConversations/)
  for (const language of ['en', 'ru']) {
    const messages = JSON.parse(await readFile(new URL(`../src/i18n/${language}.json`, import.meta.url), 'utf8'))
    assert.ok(messages.historySync.noSyncableConversations)
  }
})

test('leave is available only after a successful role read confirms a non-owner', async () => {
  const isConfirmedNonOwner = await loadPureFunction('../src/components/profile/ConversationProfileModal.tsx', 'isConfirmedNonOwner')
  assert.equal(isConfirmedNonOwner({ loading: true, failed: false, self: null }), false)
  assert.equal(isConfirmedNonOwner({ loading: false, failed: true, self: null }), false)
  assert.equal(isConfirmedNonOwner({ loading: false, failed: false, self: null }), false)
  assert.equal(isConfirmedNonOwner({ loading: false, failed: false, self: { role: 'owner' } }), false)
  assert.equal(isConfirmedNonOwner({ loading: false, failed: false, self: { role: 'member' } }), true)
})

test('the ownership warning is only shown when the loaded role confirms ownership', async () => {
  const isConfirmedOwner = await loadPureFunction('../src/components/profile/ConversationProfileModal.tsx', 'isConfirmedOwner')
  assert.equal(isConfirmedOwner({ loading: true, failed: false, self: null }), false)
  assert.equal(isConfirmedOwner({ loading: false, failed: true, self: null }), false)
  assert.equal(isConfirmedOwner({ loading: false, failed: false, self: null }), false)
  assert.equal(isConfirmedOwner({ loading: false, failed: false, self: { role: 'member' } }), false)
  assert.equal(isConfirmedOwner({ loading: false, failed: false, self: { role: 'owner' } }), true)
  const modal = await readFile(new URL('../src/components/profile/ConversationProfileModal.tsx', import.meta.url), 'utf8')
  assert.match(modal, /:\s*confirmedOwner\s*\?[\s\S]*?conversation\.leave\.ownerNote/)
})

test('clicking an image does not bubble to the attachment backdrop', async () => {
  const viewer = await readFile(new URL('../src/components/chat/AttachmentViewer.tsx', import.meta.url), 'utf8')
  assert.match(viewer, /<img[\s\S]*?onClick=\{\(event\)\s*=>\s*event\.stopPropagation\(\)\}[\s\S]*?className=/)
  assert.match(viewer, /className="animate-fh-fade[\s\S]*?onClick=\{onClose\}/)
})

test('notification preferences are account-scoped and failed reads can be retried', async () => {
  const panel = await readFile(new URL('../src/components/settings/NotificationsPanel.tsx', import.meta.url), 'utf8')
  assert.match(panel, /state\?\.accountId\s*===\s*account\.id\s*\?\s*state\.prefs\s*:\s*null/)
  assert.match(panel, /if\s*\(state\?\.accountId\s*!==\s*account\.id\s*\|\|\s*state\.prefs\s*===\s*null\)\s*return/)
  assert.match(panel, /readNotificationPrefs\(account\.id\)[\s\S]*?\.catch\(/)
  assert.match(panel, /PanelError[\s\S]*?onRetry=\{\(\)\s*=>\s*setRevision/)
})
