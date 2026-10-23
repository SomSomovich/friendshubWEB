import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import ts from 'typescript'

const apiFiles = [
  'conversations.ts',
  'saved.ts',
  'folders.ts',
  'pins.ts',
  'polls.ts',
  'scheduled.ts',
  'attachments.ts',
  'avatars.ts',
]

const requiredOperations = new Map([
  ['conversations.ts', [
    'listConversations', 'createDirectConversation', 'markConversationRead',
    'getConversationReads', 'getConversation', 'leaveConversation',
    'archiveConversation', 'unarchiveConversation', 'muteConversation',
    'unmuteConversation', 'getConversationEnvelopes',
  ]],
  ['saved.ts', ['getSavedConversation', 'getSavedMessages']],
  ['folders.ts', [
    'listFolders', 'createFolder', 'updateFolder', 'deleteFolder',
    'addConversationToFolder', 'removeConversationFromFolder',
  ]],
  ['pins.ts', ['pinMessage', 'unpinMessage', 'listPinnedMessages']],
  ['polls.ts', [
    'createPoll', 'listPolls', 'getPoll', 'votePoll', 'stopPoll',
    'deletePoll', 'addPollOption', 'deletePollOption',
  ]],
  ['scheduled.ts', ['listScheduled', 'cancelScheduled']],
  ['attachments.ts', [
    'recommendChunkSize', 'initAttachment', 'finalizeAttachment',
    'claimAttachment', 'releaseAttachment', 'getAttachmentChunks',
    'putAttachmentChunk', 'fetchAttachmentChunk',
  ]],
  ['avatars.ts', [
    'uploadAvatar', 'deleteAvatar', 'uploadGroupAvatar',
    'deleteGroupAvatar', 'uploadChannelAvatar', 'deleteChannelAvatar',
  ]],
])

function dataModule(source) {
  return `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`
}

let moduleId = 0

async function loadApiModule(file) {
  const callsUrl = dataModule(`
    export const testModuleId = ${++moduleId}
    export const calls = []
    export async function callCoreApi(...args) {
      calls.push(args)
      return { operation: args[0], args: args[1] ?? [], options: args[2] ?? {} }
    }
  `)
  const pollUrl = dataModule(`
    export async function runPollMutation(_accountId, _conversationId, action) { return action() }
  `)
  const sourceUrl = new URL(`../src/api/${file}`, import.meta.url)
  let source = await readFile(sourceUrl, 'utf8')
  source = source.replaceAll("from './coreClient'", `from '${callsUrl}'`)
  source = source.replaceAll("from './pollRateLimit'", `from '${pollUrl}'`)
  source = source.replace("import { API_BASE_URL } from './client'", "const API_BASE_URL = 'https://api.example/api/v1'")
  source = source.replace("import { API_BASE_URL } from './config'", "const API_BASE_URL = 'https://api.example/api/v1'")
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText
  const module = await import(dataModule(output))
  return { module, calls: (await import(callsUrl)).calls }
}

test('chat REST modules route operations through named friendshub-core WASM APIs', async () => {
  for (const file of apiFiles) {
    const source = await readFile(new URL(`../src/api/${file}`, import.meta.url), 'utf8')
    assert.match(source, /import\s*\{\s*callCoreApi\s*\}\s*from\s*['"]\.\/coreClient['"]/u, `${file} must import callCoreApi`)
    assert.doesNotMatch(source, /import\s*\{[^}]*\b(?:del|get|patch|post|request)\b[^}]*\}\s*from\s*['"]\.\/client['"]/u, `${file} must not use the TypeScript REST transport`)
    for (const operation of requiredOperations.get(file) ?? []) {
      assert.ok(source.includes(`'${operation}'`), `${file} must call core operation ${operation}`)
    }
  }
})

test('conversation and saved-message wrappers preserve API inputs and account policy', async () => {
  const account = { sessionToken: 'session', deviceNumber: 8 }
  const conversations = await loadApiModule('conversations.ts')
  await conversations.module.createDirectConversation(account, 'FH-42', { expiresInSeconds: 600 })
  await conversations.module.markConversationRead(account, 'conversation/1', 123)
  await conversations.module.getConversationEnvelopes(account, 'conversation/1', {
    before: 456,
    beforeId: 'envelope-9',
    limit: 50,
  })
  assert.deepEqual(conversations.calls, [
    ['createDirectConversation', [{ peerFhNumber: 'FH-42', expiresInSeconds: 600 }], { account }],
    ['markConversationRead', [{ conversationId: 'conversation/1', upTo: 123 }], { account }],
    ['getConversationEnvelopes', [{
      conversationId: 'conversation/1', before: 456, beforeId: 'envelope-9', limit: 50,
    }], { account }],
  ])

  const saved = await loadApiModule('saved.ts')
  await saved.module.getSavedMessages(account)
  assert.deepEqual(saved.calls, [[
    'getSavedMessages', [{ before: null, beforeId: null, limit: null, envelopeType: null }], { account },
  ]])
})

test('folder and pin wrappers pass route parameters as operation inputs', async () => {
  const account = { sessionToken: 'session', deviceNumber: 3 }
  const folders = await loadApiModule('folders.ts')
  await folders.module.updateFolder(account, 'folder/1', { name: 'Work', position: 2 })
  await folders.module.removeConversationFromFolder(account, 'folder/1', 'conversation/2')
  assert.deepEqual(folders.calls, [
    ['updateFolder', [{ folderId: 'folder/1', name: 'Work', position: 2 }], { account }],
    ['removeConversationFromFolder', [{ folderId: 'folder/1', conversationId: 'conversation/2' }], { account }],
  ])

  const pins = await loadApiModule('pins.ts')
  await pins.module.unpinMessage(account, 'conversation/2', 'message/3')
  assert.deepEqual(pins.calls, [[
    'unpinMessage', [{ conversationId: 'conversation/2', messageId: 'message/3' }], { account },
  ]])
})

test('poll mutations keep local rate-limit accounting and disable transport retries', async () => {
  const account = { id: 'account-1', sessionToken: 'session', deviceNumber: 2 }
  const polls = await loadApiModule('polls.ts')
  await polls.module.createPoll(account, 'conversation-4', {
    pollType: 'quiz', allowsMultiple: false, allowsRevoting: true, allowsUserOptions: false,
    openPeriodSeconds: 300, encryptedMeta: 'sealed', optionIds: ['a', 'b'], correctOptionId: 'b',
  })
  await polls.module.votePoll(account, 'conversation-4', 'poll-5', ['b'])
  assert.deepEqual(polls.calls, [
    ['createPoll', ['conversation-4', {
      pollType: 'quiz', allowsMultiple: false, allowsRevoting: true, allowsUserOptions: false,
      openPeriodSeconds: 300, encryptedMeta: 'sealed', optionIds: ['a', 'b'], correctOptionId: 'b',
    }], { account, retryOnRateLimit: false }],
    ['votePoll', [{ pollId: 'poll-5', optionIds: ['b'] }], { account, retryOnRateLimit: false }],
  ])
})

test('attachment transfers pass presigned URLs without session credentials', async () => {
  const account = { sessionToken: 'session', deviceNumber: 7 }
  const attachments = await loadApiModule('attachments.ts')
  const bytes = new Uint8Array([1, 2, 3])
  await attachments.module.finalizeAttachment(account, 'attachment-6')
  await attachments.module.putAttachmentChunk('https://storage.example/signed-put', bytes)
  await attachments.module.fetchAttachmentChunk('https://storage.example/signed-get')
  assert.deepEqual(attachments.calls, [
    ['finalizeAttachment', [{ attachmentId: 'attachment-6' }], { account, timeoutMs: 75_000 }],
    ['putAttachmentChunk', ['https://storage.example/signed-put', bytes], {}],
    ['fetchAttachmentChunk', ['https://storage.example/signed-get'], {}],
  ])
})

test('avatar uploads and deletes call named core operations', async () => {
  const account = { sessionToken: 'session', deviceNumber: 1 }
  const avatars = await loadApiModule('avatars.ts')
  const bytes = new Uint8Array([1, 2, 3])
  assert.equal(avatars.module.avatarImageUrl('account/9'), 'fh-avatar:account%2F9?r=0')
  assert.equal(avatars.module.avatarImageUrl('account-9', '/avatars/account-9?v=rev-2'), 'fh-avatar:account-9?r=1')
  assert.deepEqual(avatars.module.avatarImageInput('fh-avatar:account%2F9?r=8'), {
    accountId: 'account/9',
  })
  assert.deepEqual(avatars.module.avatarImageInput('/avatars/group-7?v=rev-3'), {
    url: '/avatars/group-7?v=rev-3',
  })
  assert.equal(avatars.module.resolveAvatarUrl('/avatars/group-7?v=rev-3'), '/avatars/group-7?v=rev-3')
  await avatars.module.uploadAvatar(account, bytes)
  await avatars.module.uploadGroupAvatar(account, 'group-7', bytes)
  await avatars.module.deleteChannelAvatar(account, 'channel-8')
  assert.deepEqual(avatars.calls, [
    ['uploadAvatar', [bytes], { account }],
    ['uploadGroupAvatar', ['group-7', bytes], { account }],
    ['deleteChannelAvatar', ['channel-8'], { account }],
  ])
})

test('attachment and avatar object-storage transfers use core-owned credential-safe operations', async () => {
  const attachments = await readFile(new URL('../src/api/attachments.ts', import.meta.url), 'utf8')
  const avatars = await readFile(new URL('../src/api/avatars.ts', import.meta.url), 'utf8')

  assert.match(attachments, /callCoreApi(?:<[^>]+>)?\('putAttachmentChunk',\s*\[uploadUrl,\s*sealed\],\s*\{\}\)/u)
  assert.match(attachments, /callCoreApi(?:<[^>]+>)?\('fetchAttachmentChunk',\s*\[downloadUrl\],\s*\{\}\)/u)
  assert.match(avatars, /callCoreApi(?:<[^>]+>)?\('uploadAvatar',\s*\[webpBytes\],\s*\{\s*account\s*\}\)/u)
})
