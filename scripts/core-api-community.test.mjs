import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import test from 'node:test'

const require = createRequire(import.meta.url)
const ts = require('typescript')
const apiRoot = fileURLToPath(new URL('../src/api/', import.meta.url))
const account = { sessionToken: 'test-session', deviceNumber: 7 }
const communityOperations = new Set()

const cases = [
  ['bots', 'getBotInfo', [account, 'bot/one'], 'getBotInfo', [{ botId: 'bot/one' }]],
  ['bots', 'listOwnedBots', [account], 'listOwnedBots', []],
  ['bots', 'listBotMessages', [account, 'bot-1', { before: 'cursor', beforeId: 'id-1', limit: 12 }], 'listBotMessages', [{ botId: 'bot-1', query: { before: 'cursor', beforeId: 'id-1', limit: 12 } }]],
  ['bots', 'sendBotMessage', [account, 'bot-1', { text: 'hello', replyToMessageId: 'msg-1' }], 'sendBotMessage', [{ botId: 'bot-1', text: 'hello', replyToMessageId: 'msg-1' }]],
  ['bots', 'listBots', [account], 'listBots', []],
  ['bots', 'createBot', [account], 'createBot', []],
  ['bots', 'setBotHandle', [account, 'bot-1', 'helperbot'], 'setBotHandle', [{ botId: 'bot-1', handle: 'helperbot' }]],
  ['bots', 'rotateBotToken', [account, 'bot-1'], 'rotateBotToken', [{ botId: 'bot-1' }]],
  ['bots', 'deleteBot', [account, 'bot-1'], 'deleteBot', [{ botId: 'bot-1' }]],

  ['channels', 'createChannel', [account, { title: 'News', description: null, isPublic: true }], 'createChannel', [{ title: 'News', description: null, isPublic: true }]],
  ['channels', 'listChannelMembers', [account, 'channel-1'], 'listChannelMembers', [{ channelId: 'channel-1' }]],
  ['channels', 'setChannelMemberRole', [account, 'channel-1', { actorType: 'bot', actorId: 'bot-1', role: 'admin' }], 'setChannelMemberRole', [{ channelId: 'channel-1', actorType: 'bot', actorId: 'bot-1', role: 'admin' }]],
  ['channels', 'removeChannelMember', [account, 'channel-1', { actorType: 'account', actorId: 'user-1' }], 'removeChannelMember', [{ channelId: 'channel-1', actorType: 'account', actorId: 'user-1' }]],
  ['channels', 'setLinkedGroup', [account, 'channel-1', null], 'setLinkedGroup', [{ channelId: 'channel-1', linkedGroupConversationId: null }]],
  ['channels', 'setChannelPublic', [account, 'channel-1', false], 'setChannelPublic', [{ channelId: 'channel-1', isPublic: false }]],
  ['channels', 'setChannelHandle', [account, 'channel-1', 'news'], 'setChannelHandle', [{ channelId: 'channel-1', handle: 'news' }]],
  ['channels', 'addChannelBot', [account, 'channel-1', 'bot-1'], 'addChannelBot', [{ channelId: 'channel-1', botId: 'bot-1' }]],
  ['channels', 'canPublish', [account, 'channel-1'], 'canPublish', ['channel-1']],
  ['channels', 'subscribeChannel', [account, 'channel-1'], 'subscribeChannel', [{ channelId: 'channel-1' }]],
  ['channels', 'unsubscribeChannel', [account, 'channel-1'], 'unsubscribeChannel', [{ channelId: 'channel-1' }]],
  ['channels', 'getChannel', [account, 'channel-1'], 'getChannel', [{ channelId: 'channel-1' }]],
  ['channels', 'listPublicChannels', [account, 17], 'listPublicChannels', [{ query: { limit: 17 } }]],
  ['channels', 'getChannelByHandle', [account, 'news'], 'getChannelByHandle', [{ handle: 'news' }]],
  ['channels', 'deleteChannel', [account, 'channel-1'], 'deleteChannel', [{ channelId: 'channel-1' }]],
  ['channels', 'transferChannelOwnership', [account, 'channel-1', 'user-2'], 'transferChannelOwnership', [{ channelId: 'channel-1', newOwnerAccountId: 'user-2' }]],
  ['channels', 'getChannelAnalytics', [account, 'channel-1'], 'getChannelAnalytics', [{ channelId: 'channel-1' }]],

  ['channel_posts', 'listChannelPosts', [account, 'channel-1', { before: 'post-1', limit: 25 }], 'listChannelPosts', [{ channelId: 'channel-1', query: { before: 'post-1', limit: 25 } }]],
  ['channel_posts', 'createChannelPost', [account, 'channel-1', { text: 'post', attachmentIds: ['a1'], replyToPostId: null, forwardFrom: null }, 'idem-1'], 'createChannelPost', ['channel-1', { text: 'post', attachmentIds: ['a1'], replyToPostId: null, forwardFrom: null }, 'idem-1']],
  ['channel_posts', 'editChannelPost', [account, 'post-1', 'edited'], 'editChannelPost', [{ postId: 'post-1', text: 'edited' }]],
  ['channel_posts', 'deleteChannelPost', [account, 'post-1'], 'deleteChannelPost', [{ postId: 'post-1' }]],
  ['channel_posts', 'pinChannelPost', [account, 'post-1'], 'pinChannelPost', [{ postId: 'post-1' }]],
  ['channel_posts', 'unpinChannelPost', [account, 'post-1'], 'unpinChannelPost', [{ postId: 'post-1' }]],
  ['channel_posts', 'listPinnedPosts', [account, 'channel-1'], 'listPinnedPosts', [{ channelId: 'channel-1' }]],
  ['channel_posts', 'listPostReactions', [account, 'post-1', { beforeCreatedAt: 100, beforeActorId: 'user-1', limit: 20 }], 'listPostReactions', [{ postId: 'post-1', query: { beforeCreatedAt: 100, beforeActorId: 'user-1', limit: 20 } }]],
  ['channel_posts', 'listAllPostReactions', [account, 'post-1'], 'listAllPostReactions', ['post-1']],
  ['channel_posts', 'getChannelPost', [account, 'post-1'], 'getChannelPost', [{ postId: 'post-1' }]],
  ['channel_posts', 'addPostReaction', [account, 'post-1', '🔥'], 'addPostReaction', [{ postId: 'post-1', emoji: '🔥' }]],
  ['channel_posts', 'removePostReaction', [account, 'post-1'], 'removePostReaction', [{ postId: 'post-1' }]],
  ['channel_posts', 'getPostDiscussion', [account, 'post-1'], 'getPostDiscussion', [{ postId: 'post-1' }]],

  ['contacts', 'listContacts', [account], 'listContacts', []],
  ['contacts', 'searchContacts', [account, 'alice', 9], 'searchContacts', [{ query: 'alice', limit: 9 }]],
  ['contacts', 'addContact', [account, { targetFhNumber: 'FH-123', localUsername: 'Alice' }], 'addContact', [{ targetFhNumber: 'FH-123', localUsername: 'Alice' }]],
  ['contacts', 'removeContact', [account, 'user-1'], 'removeContact', [{ targetAccountId: 'user-1' }]],
  ['contacts', 'listBlocks', [account], 'listBlocks', []],
  ['contacts', 'blockAccount', [account, 'user-1'], 'blockAccount', [{ targetAccountId: 'user-1' }]],
  ['contacts', 'unblockAccount', [account, 'user-1'], 'unblockAccount', [{ targetAccountId: 'user-1' }]],

  ['discover', 'getDiscoverProfile', [account], 'getDiscoverProfile', []],
  ['discover', 'saveDiscoverProfile', [account, { displayName: 'A', city: 'Yekaterinburg', birthYear: 1990, gender: 'other', lookingFor: 'friendship', bio: null, interests: ['music'], isListed: true }], 'saveDiscoverProfile', [{ displayName: 'A', city: 'Yekaterinburg', birthYear: 1990, gender: 'other', lookingFor: 'friendship', bio: null, interests: ['music'], isListed: true }]],
  ['discover', 'hideDiscoverProfile', [account], 'hideDiscoverProfile', []],
  ['discover', 'listDiscoverProfiles', [account, { city: 'Yekaterinburg', gender: 'other', lookingFor: 'chat', minAge: 20, maxAge: 40, interests: ['music', 'film'], query: 'alice' }, { before: 900, beforeAccountId: 'user-9' }, 11], 'listDiscoverProfiles', [{ filters: { city: 'Yekaterinburg', gender: 'other', lookingFor: 'chat', minAge: 20, maxAge: 40, interests: ['music', 'film'], query: 'alice' }, cursor: { before: 900, beforeAccountId: 'user-9' }, limit: 11 }]],
  ['discover', 'getDiscoverProfileDetails', [account, 'user-2'], 'getDiscoverProfileDetails', [{ accountId: 'user-2' }]],

  ['groups', 'createGroup', [account, { title: 'Group', memberIds: ['u1'], isPublic: true, description: null, expiresInSeconds: 3600 }], 'createGroup', [{ title: 'Group', memberIds: ['u1'], isPublic: true, description: null, expiresInSeconds: 3600 }]],
  ['groups', 'listPublicGroups', [account, 13], 'listPublicGroups', [{ query: { limit: 13 } }]],
  ['groups', 'joinGroup', [account, 'group-1'], 'joinGroup', [{ conversationId: 'group-1' }]],
  ['groups', 'getGroupByHandle', [account, 'club'], 'getGroupByHandle', [{ handle: 'club' }]],
  ['groups', 'listGroupMembers', [account, 'group-1'], 'listGroupMembers', [{ conversationId: 'group-1' }]],
  ['groups', 'setGroupMemberTag', [account, 'group-1', 'user-1', 'moderator'], 'setGroupMemberTag', [{ conversationId: 'group-1', targetAccountId: 'user-1', tag: 'moderator' }]],
  ['groups', 'removeGroupMemberTag', [account, 'group-1', 'user-1'], 'removeGroupMemberTag', [{ conversationId: 'group-1', targetAccountId: 'user-1' }]],
  ['groups', 'setMemberRole', [account, 'group-1', { targetAccountId: 'user-1', role: 'admin', permissions: 8 }], 'setMemberRole', [{ conversationId: 'group-1', targetAccountId: 'user-1', role: 'admin', permissions: 8 }]],
  ['groups', 'muteMember', [account, 'group-1', { targetAccountId: 'user-1', mutedUntil: 0 }], 'muteMember', [{ conversationId: 'group-1', targetAccountId: 'user-1', mutedUntil: 0 }]],
  ['groups', 'setGroupHandle', [account, 'group-1', 'club'], 'setGroupHandle', [{ conversationId: 'group-1', handle: 'club' }]],
  ['groups', 'createInvite', [account, 'conversation-1', 'one_time'], 'createInvite', [{ conversationId: 'conversation-1', kind: 'one_time' }]],
  ['groups', 'listInvites', [account, 'conversation-1'], 'listInvites', [{ conversationId: 'conversation-1' }]],
  ['groups', 'revokeInvite', [account, 'invite-1'], 'revokeInvite', [{ inviteId: 'invite-1' }]],
  ['groups', 'joinByInvite', [account, 'invite-token'], 'joinByInvite', ['invite-token']],
  ['groups', 'getGroup', [account, 'group-1'], 'getGroup', [{ conversationId: 'group-1' }]],
  ['groups', 'updateGroup', [account, 'group-1', { title: 'New', isPublic: false }], 'updateGroup', [{ conversationId: 'group-1', title: 'New', description: undefined, isPublic: false }]],
  ['groups', 'deleteGroup', [account, 'group-1'], 'deleteGroup', [{ conversationId: 'group-1' }]],
  ['groups', 'transferGroupOwnership', [account, 'group-1', 'user-2'], 'transferGroupOwnership', [{ conversationId: 'group-1', newOwnerAccountId: 'user-2' }]],
  ['groups', 'addGroupMember', [account, 'group-1', 'user-1'], 'addGroupMember', [{ conversationId: 'group-1', accountId: 'user-1' }]],
  ['groups', 'removeGroupMember', [account, 'group-1', 'user-1'], 'removeGroupMember', [{ conversationId: 'group-1', accountId: 'user-1' }]],
  ['groups', 'banGroupMember', [account, 'group-1', 'user-1', 'spam'], 'banGroupMember', [{ conversationId: 'group-1', accountId: 'user-1', reason: 'spam' }]],
  ['groups', 'listGroupBans', [account, 'group-1'], 'listGroupBans', [{ conversationId: 'group-1' }]],
  ['groups', 'unbanGroupMember', [account, 'group-1', 'user-1'], 'unbanGroupMember', [{ conversationId: 'group-1', accountId: 'user-1' }]],

  ['handles', 'resolveHandle', [account, 'club'], 'resolveHandle', [{ handle: 'club' }]],
  ['handles', 'resolveHandles', [account, ['club', 'news']], 'resolveHandles', [['club', 'news']]],
  ['handles', 'checkHandleAvailability', [account, 'helperbot'], 'checkHandleAvailability', [{ handle: 'helperbot' }]],
  ['search', 'searchGlobal', [account, 'alice', 'identifiers', 10], 'searchGlobal', [{ query: 'alice', scope: 'identifiers', limit: 10 }]],
]

for (const [, , , operation] of cases) communityOperations.add(operation)

function coreResult(operation) {
  if (operation === 'listContacts' || operation === 'searchContacts') {
    return [{ targetAccountId: 'user-1', avatarUrl: '/avatars/v1' }]
  }
  if (operation === 'addContact') {
    return { targetAccountId: 'user-1', avatarUrl: '/avatars/v1' }
  }
  if (operation === 'canPublish') return true
  if (operation === 'joinByInvite') return 'conversation-1'
  if (operation === 'resolveHandles') return [{ handleInput: 'club', found: true }]
  if (operation === 'searchGlobal') return [{ entityType: 'group', entityId: 'group-1' }]
  if (operation === 'listAllPostReactions') return []
  return { operation }
}

const loadedModules = new Map()

async function loadApiModule(name) {
  const path = `${apiRoot}${name}.ts`
  const source = await readFile(path, 'utf8')
  const { outputText, diagnostics } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    reportDiagnostics: true,
  })
  assert.equal(diagnostics?.some(({ category }) => category === ts.DiagnosticCategory.Error), false, `${name}.ts transpiles`)

  const calls = []
  const module = { exports: {} }
  const avatars = []
  const runtimeRequire = (specifier) => {
    if (specifier === './coreClient') {
      return { callCoreApi: (operation, args = [], options = {}) => {
        calls.push({ operation, args, options })
        return Promise.resolve(coreResult(operation))
      } }
    }
    if (specifier === './avatars') {
      return {
        rememberAvatarUrl: (...args) => avatars.push(args),
        rememberAvatarUrls: () => {},
      }
    }
    if (specifier === './botApi') {
      return {
        answerBotCallbackQuery: async () => {},
        getBotUpdates: async () => ({}),
        pollBotUpdates: async () => {},
      }
    }
    throw new Error(`${name}.ts imported unexpected runtime module ${specifier}`)
  }
  vm.runInNewContext(outputText, { module, exports: module.exports, require: runtimeRequire }, { filename: path })
  const result = { api: module.exports, calls, avatars, source }
  loadedModules.set(name, result)
  return result
}

test('community API modules do not import the TypeScript HTTP client or construct REST routes', async () => {
  for (const name of ['bots', 'channels', 'channel_posts', 'contacts', 'discover', 'groups', 'handles', 'search']) {
    const source = await readFile(`${apiRoot}${name}.ts`, 'utf8')
    assert.doesNotMatch(source, /from\s+['"]\.\/client['"]/, `${name}.ts must use friendshub-core`)
    assert.match(source, /from\s+['"]\.\/coreClient['"]/, `${name}.ts must call the shared core adapter`)
    assert.doesNotMatch(source, /encodeURIComponent\s*\(/, `${name}.ts must not encode route parameters`)
    assert.doesNotMatch(source, /\b(?:get|post|put|patch|del)<[^>]+>\s*\(/, `${name}.ts must not call typed REST helpers`)
  }
})

test('every wrapper operation exists in the checked-in generated core WASM binding', async () => {
  const declarations = await readFile(new URL('../src/wasm/core/friendshub_core_wasm.d.ts', import.meta.url), 'utf8')
  for (const operation of communityOperations) {
    assert.match(declarations, new RegExp(`\\b${operation}\\s*\\(`), `${operation} must exist in BrowserApi`)
  }
})

test('community API wrappers call the matching named core operation with WEB-shaped arguments', async (t) => {
  for (const [moduleName, functionName, callArgs, operation, expectedArgs, expectedOptions = {}] of cases) {
    await t.test(`${moduleName}.${functionName} → ${operation}`, async () => {
      const { api, calls } = loadedModules.get(moduleName) ?? await loadApiModule(moduleName)
      calls.length = 0
      assert.equal(typeof api[functionName], 'function', `${moduleName}.${functionName} remains exported`)

      const result = await api[functionName](...callArgs)

      assert.equal(calls.length, 1, 'one core operation per API call')
      const [call] = calls
      assert.equal(call.operation, operation)
      assert.deepEqual(JSON.parse(JSON.stringify(call.args)), JSON.parse(JSON.stringify(expectedArgs)))
      assert.deepEqual(JSON.parse(JSON.stringify(call.options)), {
        account,
        ...expectedOptions,
      })
      assert.deepEqual(JSON.parse(JSON.stringify(result)), JSON.parse(JSON.stringify(coreResult(operation))))
    })
  }
})

test('discover details forwards cancellation through the core adapter', async () => {
  const { api, calls } = loadedModules.get('discover') ?? await loadApiModule('discover')
  calls.length = 0
  const signal = { aborted: false }

  await api.getDiscoverProfileDetails(account, 'user-2', signal)

  assert.equal(calls[0].operation, 'getDiscoverProfileDetails')
  assert.deepEqual(JSON.parse(JSON.stringify(calls[0].args)), [{ accountId: 'user-2' }])
  assert.equal(calls[0].options.signal, signal)
})

test('contact avatar cache side effects remain attached to core results', async () => {
  const { api, avatars } = loadedModules.get('contacts') ?? await loadApiModule('contacts')
  avatars.length = 0

  const contacts = await api.listContacts(account)
  assert.equal(contacts[0].targetAccountId, 'user-1')
  assert.deepEqual(JSON.parse(JSON.stringify(avatars)), [['user-1', '/avatars/v1']])

  avatars.length = 0
  const added = await api.addContact(account, { targetFhNumber: 'FH-123', localUsername: 'Alice' })
  assert.equal(added.targetAccountId, 'user-1')
  assert.deepEqual(JSON.parse(JSON.stringify(avatars)), [['user-1', '/avatars/v1']])
})
