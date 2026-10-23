import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'

async function loadPureFunction(path, name) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8')
  const declaration = source.match(new RegExp(`(?:export )?function ${name}\\([\\s\\S]*?\\n\\}`))?.[0]
  assert.ok(declaration, `expected ${name} to be exported from ${path}`)
  const javascript = ts.transpileModule(declaration.replace(/^export /u, ''), {
    compilerOptions: { target: ts.ScriptTarget.ES2022 },
  }).outputText
  return new Function(`${javascript}\nreturn ${name}`)()
}

test('account-list storage errors replace the loading skeleton with a retry action', async () => {
  const panel = await readFile(new URL('../src/components/settings/AccountsPanel.tsx', import.meta.url), 'utf8')
  assert.match(panel, /import\s+\{\s*PanelError\s*\}\s+from\s+'\.\/PanelError'/)
  assert.match(panel, /\.catch\(\(error: unknown\)[\s\S]*?setLoadError\(/)
  assert.match(panel, /loadError\s*!==\s*null\s*\?\s*\(\s*<PanelError[\s\S]*?onRetry=/)
  assert.match(panel, /onRetry=\{\(\)\s*=>\s*\{[\s\S]*?setAccounts\(null\)[\s\S]*?setLoadError\(null\)[\s\S]*?setRevision/)
})

test('history sync has no requestable conversations when only channels are present', async () => {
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
})
