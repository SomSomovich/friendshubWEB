/** Run: node --experimental-vm-modules scripts/api-contracts.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { SourceTextModule, SyntheticModule, createContext } from 'node:vm'
import ts from 'typescript'

async function loadSource(path, respond = () => ({})) {
  const calls = []
  const context = createContext({ console, Date, Number, Set, Map, Error, Promise, URL })
  const cache = new Map()
  async function module(url) {
    if (cache.has(url.href)) return cache.get(url.href)
    if (url.pathname.endsWith('/api/coreClient.ts')) {
      const callCoreApi = async (operation, args = [], options = {}) => {
        const call = JSON.parse(JSON.stringify({ operation, args, options }))
        calls.push(call)
        return respond(operation, call.args, call.options)
      }
      const stub = new SyntheticModule(['callCoreApi'], function () {
        this.setExport('callCoreApi', callCoreApi)
      }, { context })
      cache.set(url.href, stub)
      return stub
    }
    if (url.pathname.endsWith('/api/errors.ts')) {
      class ApiError extends Error {
        constructor(options) {
          super(options.message)
          Object.assign(this, options)
        }
      }
      const stub = new SyntheticModule(['ApiError'], function () {
        this.setExport('ApiError', ApiError)
      }, { context })
      cache.set(url.href, stub)
      return stub
    }
    if (url.pathname.endsWith('.json')) {
      const value = JSON.parse(await readFile(url, 'utf8'))
      const jsonModule = new SyntheticModule(['default'], function () {
        this.setExport('default', value)
      }, { context, identifier: url.href })
      cache.set(url.href, jsonModule)
      return jsonModule
    }
    const source = await readFile(url, 'utf8')
    const moduleSource = url.pathname.endsWith('.js')
      ? source
      : ts.transpileModule(source, {
        compilerOptions: { target: ts.ScriptTarget.ES2023, module: ts.ModuleKind.ESNext, verbatimModuleSyntax: true },
      }).outputText
    const mod = new SourceTextModule(moduleSource, { context, identifier: url.href })
    cache.set(url.href, mod)
    return mod
  }
  const mod = await module(new URL(`../src/${path}.ts`, import.meta.url))
  await mod.link(async (specifier, parent) => {
    const unresolved = new URL(specifier, parent.identifier)
    const hasExtension = /\.[a-z0-9]+$/iu.test(unresolved.pathname)
    const candidates = hasExtension
      ? [unresolved]
      : ['.ts', '.tsx', '.js', '.json'].map((extension) => new URL(`${unresolved.href}${extension}`))
    for (const candidate of candidates) {
      try {
        await readFile(candidate)
        return module(candidate)
      } catch (error) {
        if (error?.code !== 'ENOENT') throw error
      }
    }
    throw new Error(`cannot resolve ${specifier} from ${parent.identifier}`)
  })
  await mod.evaluate()
  return { api: mod.namespace, calls }
}
const account = { id: 'self', sessionToken: 'token', deviceNumber: 3 }
const accountOptions = { account }
const operationCall = (operation, args = [], options = accountOptions) => ({ operation, args, options })

test('profile fields replace the complete set and support clearing all fields', async () => {
  const { api, calls } = await loadSource('api/profile')
  await api.getProfileFields(account)
  await api.setProfileFields(account, [{ label: 'Site', value: 'example.com' }])
  await api.setProfileFields(account, [])
  assert.deepEqual(calls, [
    operationCall('getProfileFields'),
    operationCall('setProfileFields', [{ fields: [{ label: 'Site', value: 'example.com' }] }]),
    operationCall('setProfileFields', [{ fields: [] }]),
  ])
})

test('privacy policy operations preserve their distinct API values', async () => {
  const { api, calls } = await loadSource('api/profile')
  await api.getDmPolicy(account)
  await api.setDmPolicy(account, 'contacts_only')
  await api.getGroupAddPolicy(account)
  await api.setGroupAddPolicy(account, 'nobody')
  assert.deepEqual(calls[1], operationCall('setDmPolicy', [{ policy: 'contacts_only' }]))
  assert.deepEqual(calls[3], operationCall('setGroupAddPolicy', [{ policy: 'nobody' }]))
})

test('group exception operations preserve account and target IDs', async () => {
  const { api, calls } = await loadSource('api/profile')
  await api.listGroupAddExceptions(account)
  await api.addGroupAddException(account, 'other')
  await api.removeGroupAddException(account, 'id/with space')
  assert.deepEqual(calls[1], operationCall('addGroupAddException', [{ accountId: 'other' }]))
  assert.deepEqual(calls[2], operationCall('removeGroupAddException', [{ accountId: 'id/with space' }]))
})

test('invisibility is read from the account API', async () => {
  const { api, calls } = await loadSource('api/profile')
  await api.getInvisible(account)
  assert.deepEqual(calls[0], operationCall('getInvisible'))
})

test('profile field limits count Unicode code points and accept the documented boundaries', async () => {
  const { api } = await loadSource('utils/profileFields')
  assert.equal(api.validProfileFields([{ label: '😀'.repeat(64), value: '😀'.repeat(128) }]), true)
  assert.equal(api.validProfileFields([{ label: 'a'.repeat(65), value: 'v' }]), false)
  assert.equal(api.validProfileFields([{ label: 'a', value: 'v'.repeat(129) }]), false)
  assert.equal(api.validProfileFields(Array.from({ length: 10 }, () => ({ label: 'a', value: 'v' }))), true)
  assert.equal(api.validProfileFields(Array.from({ length: 11 }, () => ({ label: 'a', value: 'v' }))), false)
  assert.equal(api.validProfileFields([{ label: ' ', value: 'v' }]), false)
  assert.equal(api.validProfileFields([]), true)
})


test('group updates preserve the conversation ID and explicit false visibility flag', async () => {
  const { api, calls } = await loadSource('api/groups')
  await api.updateGroup(account, 'group/id', { title: 'Updated', description: '', isPublic: false })
  assert.deepEqual(calls[0], operationCall('updateGroup', [{
    conversationId: 'group/id', title: 'Updated', description: '', isPublic: false,
  }]))
})

test('group member and ownership operations preserve IDs and account fields', async () => {
  const { api, calls } = await loadSource('api/groups')
  await api.addGroupMember(account, 'group', 'other')
  await api.removeGroupMember(account, 'group', 'other/id')
  await api.transferGroupOwnership(account, 'group', 'owner')
  await api.deleteGroup(account, 'group')
  assert.deepEqual(calls[0], operationCall('addGroupMember', [{ conversationId: 'group', accountId: 'other' }]))
  assert.deepEqual(calls[1], operationCall('removeGroupMember', [{ conversationId: 'group', accountId: 'other/id' }]))
  assert.deepEqual(calls[2], operationCall('transferGroupOwnership', [{ conversationId: 'group', newOwnerAccountId: 'owner' }]))
  assert.deepEqual(calls[3], operationCall('deleteGroup', [{ conversationId: 'group' }]))
})

test('group ban operations preserve IDs, list targets and unban the requested account', async () => {
  const { api, calls } = await loadSource('api/groups')
  await api.banGroupMember(account, 'group/id', 'account/id', 'spam')
  await api.banGroupMember(account, 'group', 'other')
  await api.listGroupBans(account, 'group/id')
  await api.unbanGroupMember(account, 'group/id', 'account/id')
  assert.deepEqual(calls[0], operationCall('banGroupMember', [{ conversationId: 'group/id', accountId: 'account/id', reason: 'spam' }]))
  assert.deepEqual(calls[1], operationCall('banGroupMember', [{ conversationId: 'group', accountId: 'other' }]))
  assert.deepEqual(calls[2], operationCall('listGroupBans', [{ conversationId: 'group/id' }]))
  assert.deepEqual(calls[3], operationCall('unbanGroupMember', [{ conversationId: 'group/id', accountId: 'account/id' }]))
})

test('discover profile operations preserve the WEB update fields', async () => {
  const { api, calls } = await loadSource('api/discover')
  const profile = {
    displayName: 'Alice', city: 'Yekaterinburg', birthYear: 1995, gender: 'female',
    lookingFor: 'friendship', bio: null, interests: ['music'], isListed: true,
  }
  await api.getDiscoverProfile(account)
  await api.saveDiscoverProfile(account, profile)
  await api.hideDiscoverProfile(account)
  assert.deepEqual(calls.map(({ operation, args }) => [operation, args]), [
    ['getDiscoverProfile', []],
    ['saveDiscoverProfile', [{
      displayName: 'Alice', city: 'Yekaterinburg', birthYear: 1995, gender: 'female',
      lookingFor: 'friendship', bio: null, interests: ['music'], isListed: true,
    }]],
    ['hideDiscoverProfile', []],
  ])
  assert.deepEqual(calls[1].options, accountOptions)
  assert.deepEqual(calls[2].options, accountOptions)
})

test('dating search passes filters and the composite cursor together to core', async () => {
  const { api, calls } = await loadSource('api/discover')
  const filters = {
    city: 'Yekaterinburg', gender: 'female', lookingFor: 'friendship',
    minAge: 20, maxAge: 35, interests: ['music', 'hiking'], query: 'Alice',
  }
  const cursor = { before: 1792281600, beforeAccountId: 'last-account' }
  await api.listDiscoverProfiles(account, filters, cursor, 20)
  assert.deepEqual(calls[0], operationCall('listDiscoverProfiles', [{ filters, cursor, limit: 20 }]))
})

test('dating profile detail forwards arbitrary account IDs to core', async () => {
  const { api, calls } = await loadSource('api/discover')
  await api.getDiscoverProfileDetails(account, 'account/id with space')
  assert.deepEqual(calls[0], operationCall('getDiscoverProfileDetails', [{ accountId: 'account/id with space' }]))
})

test('poll operations preserve settings, encrypted metadata and optional pagination', async () => {
  const { api, calls } = await loadSource('api/polls')
  const input = {
    pollType: 'quiz', allowsMultiple: false, allowsRevoting: true, allowsUserOptions: true,
    openPeriodSeconds: 3600, encryptedMeta: 'AQID', optionIds: ['a1', 'b2'], correctOptionId: 'a1',
  }
  await api.createPoll(account, 'conversation/id', input)
  await api.listPolls(account, 'conversation/id', { before: 0, limit: 25 })
  await api.listPolls(account, 'conversation/id')
  await api.getPoll(account, 'poll/id')
  await api.votePoll(account, 'conversation/id', 'poll/id', ['a1'])
  await api.stopPoll(account, 'conversation/id', 'poll/id')
  await api.deletePoll(account, 'conversation/id', 'poll/id')
  await api.addPollOption(account, 'conversation/id', 'poll/id', 'new-id', 'BAUG')
  await api.deletePollOption(account, 'conversation/id', 'poll/id', 'new/id')
  assert.deepEqual(calls[0], operationCall('createPoll', ['conversation/id', input], { ...accountOptions, retryOnRateLimit: false }))
  assert.deepEqual(calls[1], operationCall('listPolls', [{ conversationId: 'conversation/id', before: 0, limit: 25 }]))
  assert.deepEqual(calls[2], operationCall('listPolls', [{ conversationId: 'conversation/id' }]))
  assert.deepEqual(calls.slice(3).map(({ operation, args }) => [operation, args]), [
    ['getPoll', [{ pollId: 'poll/id' }]],
    ['votePoll', [{ pollId: 'poll/id', optionIds: ['a1'] }]],
    ['stopPoll', [{ pollId: 'poll/id' }]],
    ['deletePoll', [{ pollId: 'poll/id' }]],
    ['addPollOption', [{ pollId: 'poll/id', optionId: 'new-id', encryptedMeta: 'BAUG' }]],
    ['deletePollOption', [{ pollId: 'poll/id', optionId: 'new/id' }]],
  ])
  assert.ok(calls.slice(4).every(({ options }) => options.retryOnRateLimit === false))
})
test('channel operations cover detail, discovery, analytics and ownership actions', async () => {
  const { api, calls } = await loadSource('api/channels')
  await api.getChannel(account, 'channel')
  await api.listPublicChannels(account, 100)
  await api.getChannelByHandle(account, 'a/b')
  await api.getChannelAnalytics(account, 'channel')
  await api.transferChannelOwnership(account, 'channel', 'owner')
  await api.deleteChannel(account, 'channel')
  assert.deepEqual(calls.map(({ operation, args }) => [operation, args]), [
    ['getChannel', [{ channelId: 'channel' }]],
    ['listPublicChannels', [{ query: { limit: 100 } }]],
    ['getChannelByHandle', [{ handle: 'a/b' }]],
    ['getChannelAnalytics', [{ channelId: 'channel' }]],
    ['transferChannelOwnership', [{ channelId: 'channel', newOwnerAccountId: 'owner' }]],
    ['deleteChannel', [{ channelId: 'channel' }]],
  ])
})

test('account resolution forwards the full input to core for deduplication and batching', async () => {
  const { api, calls } = await loadSource('api/accounts', (_operation, args) => [...new Set(args[0])].map((accountId) => ({ accountId, avatarUrl: null })))
  const ids = Array.from({ length: 405 }, (_, index) => `account-${index}`)
  const result = await api.getAccountsBatch(account, [...ids, ids[0]])
  assert.equal(result.length, 405)
  assert.deepEqual(calls, [operationCall('getAccountsBatch', [[...ids, ids[0]]])])
  await api.getAccountsBatch(account, [])
  assert.deepEqual(calls[1], operationCall('getAccountsBatch', [[]]))
})


test('bot management keeps one-time credentials in dedicated mutation responses', async () => {
  const { api, calls } = await loadSource('api/bots')
  await api.listBots(account)
  await api.createBot(account)
  await api.setBotHandle(account, 'bot/id', 'examplebot')
  await api.rotateBotToken(account, 'bot/id')
  await api.deleteBot(account, 'bot/id')
  assert.deepEqual(calls.map(({ operation, args }) => [operation, args]), [
    ['listBots', []], ['createBot', []], ['setBotHandle', [{ botId: 'bot/id', handle: 'examplebot' }]],
    ['rotateBotToken', [{ botId: 'bot/id' }]], ['deleteBot', [{ botId: 'bot/id' }]],
  ])
})

test('bot pages send both cursor fields, including a zero timestamp', async () => {
  const { api, calls } = await loadSource('api/bots')
  await api.listBotMessages(account, 'bot', { before: 0, beforeId: 'boundary', limit: 200 })
  assert.deepEqual(calls[0], operationCall('listBotMessages', [{ botId: 'bot', query: { before: 0, beforeId: 'boundary', limit: 200 } }]))
})

test('bot handles require their suffix without weakening group and channel validation', async () => {
  const { api } = await loadSource('utils/handle')
  assert.equal(api.validateHandle('examplebot', 'bot'), null)
  assert.equal(api.validateHandle('examplebot'), 'botSuffix')
  assert.equal(api.validateHandle('example', 'bot'), 'requiresBotSuffix')
  assert.equal(api.validateHandle('example'), null)
  assert.equal(api.validateHandle('botfather', 'bot'), 'reserved')
})

test('DESC bot history merges with a live arrival without reversing or duplicating the thread', async () => {
  const { api } = await loadSource('utils/botMessages')
  const result = api.mergeBotMessages([{ id: 'live', createdAt: 30 }, { id: 'b', createdAt: 20 }], [{ id: 'b', createdAt: 20 }, { id: 'a', createdAt: 10 }])
  assert.equal(JSON.stringify(result.map((message) => message.id)), JSON.stringify(['a', 'b', 'live']))
})


test('device history operation preserves session binding and the complete boundary', async () => {
  const { api, calls } = await loadSource('api/conversations')
  await api.getConversationEnvelopes(account, 'chat/id', { before: 1000, beforeId: 'boundary', limit: 500 })
  assert.deepEqual(calls[0], operationCall('getConversationEnvelopes', [{
    conversationId: 'chat/id', before: 1000, beforeId: 'boundary', limit: 500,
  }]))
})

test('saved history operation preserves the documented envelope type filter', async () => {
  const { api, calls } = await loadSource('api/saved', () => ({ envelopes: [] }))
  await api.getSavedMessages(account, { before: 1000, beforeId: 'boundary', envelopeType: 1 })
  assert.deepEqual(calls[0], operationCall('getSavedMessages', [{
    before: 1000, beforeId: 'boundary', limit: null, envelopeType: 1,
  }]))
})


test('channel invitations use the same join contract as groups', async () => {
  const { api, calls } = await loadSource('api/groups', () => 'channel')
  assert.equal(await api.joinByInvite(account, 'token/value'), 'channel')
  assert.deepEqual(calls[0], operationCall('joinByInvite', ['token/value']))
})


test('channel reactions preserve their timestamp and actor cursor fields', async () => {
  const { api, calls } = await loadSource('api/channel_posts')
  await api.listPostReactions(account, 'post/id')
  assert.deepEqual(calls[0], operationCall('listPostReactions', [{ postId: 'post/id', query: { limit: 200 } }]))
  await api.listPostReactions(account, 'post/id', { beforeCreatedAt: 0, beforeActorId: 'actor', limit: 100 })
  assert.deepEqual(calls[1], operationCall('listPostReactions', [{
    postId: 'post/id', query: { beforeCreatedAt: 0, beforeActorId: 'actor', limit: 100 },
  }]))
  await api.getChannelPost(account, 'post/id')
  assert.deepEqual(calls[2], operationCall('getChannelPost', [{ postId: 'post/id' }]))
})
