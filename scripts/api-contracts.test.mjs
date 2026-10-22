/** Run: node --experimental-vm-modules scripts/api-contracts.test.mjs */
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { SourceTextModule, SyntheticModule, createContext } from 'node:vm'
import ts from 'typescript'

const require = createRequire(import.meta.url)
const protobufRuntime = require('protobufjs/minimal.js')

async function loadSource(path, respond = () => ({})) {
  const calls = []
  const context = createContext({ console, Date, Number, Set, Map, Error, Promise })
  const cache = new Map()
  async function module(url) {
    if (cache.has(url.href)) return cache.get(url.href)
    if (url.pathname.endsWith('/api/client.ts')) {
      const recordCall = (method, args) => {
        calls.push(JSON.parse(JSON.stringify({ method, args })))
        return respond(method, args)
      }
      const exports = {
        API_BASE_URL: 'https://api.example.test/api/v1',
        ...Object.fromEntries(['get', 'post', 'put', 'patch', 'del'].map((method) => [method,
          async (...args) => recordCall(method, args),
        ])),
        request: async (...args) => recordCall('request', args),
      }
      const stub = new SyntheticModule(Object.keys(exports), function () {
        for (const [name, value] of Object.entries(exports)) this.setExport(name, value)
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
    if (specifier === 'protobufjs/minimal.js') {
      const runtimeModule = new SyntheticModule(['default'], function () {
        this.setExport('default', protobufRuntime)
      }, { context, identifier: specifier })
      return runtimeModule
    }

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

test('profile fields replace the complete set and support clearing all fields', async () => {
  const { api, calls } = await loadSource('api/profile')
  await api.getProfileFields(account)
  await api.setProfileFields(account, [{ label: 'Site', value: 'example.com' }])
  await api.setProfileFields(account, [])
  assert.deepEqual(calls.map(({ method, args }) => [method, args[0]]), [
    ['get', '/profile/fields'], ['put', '/profile/fields'], ['put', '/profile/fields'],
  ])
  assert.deepEqual(calls[2].args[1], { fields: [] })
  assert.deepEqual(calls[1].args[2], { account })
})

test('privacy policy endpoints use their distinct API values', async () => {
  const { api, calls } = await loadSource('api/profile')
  await api.getDmPolicy(account)
  await api.setDmPolicy(account, 'contacts_only')
  await api.getGroupAddPolicy(account)
  await api.setGroupAddPolicy(account, 'nobody')
  assert.deepEqual(calls[1], { method: 'put', args: ['/profile/dm-policy', { policy: 'contacts_only' }, { account }] })
  assert.deepEqual(calls[3], { method: 'put', args: ['/profile/group-add-policy', { policy: 'nobody' }, { account }] })
})

test('group exceptions use account_id in the body and an encoded ID in DELETE', async () => {
  const { api, calls } = await loadSource('api/profile')
  await api.listGroupAddExceptions(account)
  await api.addGroupAddException(account, 'other')
  await api.removeGroupAddException(account, 'id/with space')
  assert.deepEqual(calls[1].args[1], { account_id: 'other' })
  assert.equal(calls[2].args[0], '/profile/group-add-exceptions/id%2Fwith%20space')
  assert.equal(calls[2].method, 'del')
})

test('invisibility is read from the account API', async () => {
  const { api, calls } = await loadSource('api/profile')
  await api.getInvisible(account)
  assert.deepEqual(calls[0], { method: 'get', args: ['/profile/invisible', { account }] })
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


test('group changes use PATCH and preserve an explicit false visibility flag', async () => {
  const { api, calls } = await loadSource('api/groups')
  await api.updateGroup(account, 'group/id', { title: 'Updated', description: '', isPublic: false })
  assert.deepEqual(calls[0], { method: 'patch', args: ['/groups/group%2Fid', { title: 'Updated', description: '', is_public: false }, { account }] })
})

test('group member and ownership endpoints encode IDs and send account fields', async () => {
  const { api, calls } = await loadSource('api/groups')
  await api.addGroupMember(account, 'group', 'other')
  await api.removeGroupMember(account, 'group', 'other/id')
  await api.transferGroupOwnership(account, 'group', 'owner')
  await api.deleteGroup(account, 'group')
  assert.deepEqual(calls[0].args[1], { account_id: 'other' })
  assert.equal(calls[1].args[0], '/groups/group/members/other%2Fid')
  assert.deepEqual(calls[2].args[1], { new_owner_account_id: 'owner' })
  assert.equal(calls[3].method, 'del')
})

test('group bans remove with the ban endpoint, list banned accounts and unban by encoded ID', async () => {
  const { api, calls } = await loadSource('api/groups')
  await api.banGroupMember(account, 'group/id', 'account/id', 'spam')
  await api.banGroupMember(account, 'group', 'other')
  await api.listGroupBans(account, 'group/id')
  await api.unbanGroupMember(account, 'group/id', 'account/id')
  assert.deepEqual(calls[0], {
    method: 'post',
    args: ['/groups/group%2Fid/bans', { account_id: 'account/id', reason: 'spam' }, { account }],
  })
  assert.deepEqual(calls[1].args[1], { account_id: 'other' })
  assert.equal(calls[2].args[0], '/groups/group%2Fid/bans')
  assert.deepEqual(calls[2].args[1], { account })
  assert.equal(calls[3].args[0], '/groups/group%2Fid/bans/account%2Fid')
  assert.equal(calls[3].method, 'del')
})

test('dating profile endpoints use the documented paths and snake_case update body', async () => {
  const { api, calls } = await loadSource('api/discover')
  const profile = {
    displayName: 'Alice', city: 'Yekaterinburg', birthYear: 1995, gender: 'female',
    lookingFor: 'friendship', bio: null, interests: ['music'], isListed: true,
  }
  await api.getDiscoverProfile(account)
  await api.saveDiscoverProfile(account, profile)
  await api.hideDiscoverProfile(account)
  assert.deepEqual(calls.map(({ method, args }) => [method, args[0]]), [
    ['get', '/discover/profile'], ['put', '/discover/profile'], ['del', '/discover/profile'],
  ])
  assert.deepEqual(calls[1].args[1], {
    display_name: 'Alice', city: 'Yekaterinburg', birth_year: 1995, gender: 'female',
    looking_for: 'friendship', bio: null, interests: ['music'], is_listed: true,
  })
  assert.deepEqual(calls[1].args[2], { account })
  assert.deepEqual(calls[2].args[2], { account })
})

test('dating search maps filters and sends the composite cursor together', async () => {
  const { api, calls } = await loadSource('api/discover')
  const filters = {
    city: 'Yekaterinburg', gender: 'female', lookingFor: 'friendship',
    minAge: 20, maxAge: 35, interests: ['music', 'hiking'], query: 'Alice',
  }
  const cursor = { before: 1792281600, beforeAccountId: 'last-account' }
  await api.listDiscoverProfiles(account, filters, cursor, 20)
  assert.deepEqual(calls[0], {
    method: 'get',
    args: ['/discover', {
      account,
      query: {
        city: 'Yekaterinburg', gender: 'female', looking_for: 'friendship',
        min_age: 20, max_age: 35, interests: 'music,hiking', q: 'Alice', limit: 20,
        before: 1792281600, before_account_id: 'last-account',
      },
    }],
  })
})

test('dating profile detail encodes account IDs in the path', async () => {
  const { api, calls } = await loadSource('api/discover')
  await api.getDiscoverProfileDetails(account, 'account/id with space')
  assert.equal(calls[0].args[0], '/discover/account%2Fid%20with%20space')
  assert.deepEqual(calls[0].args[1], { account })
})

test('poll endpoints preserve settings, encrypted metadata and optional pagination', async () => {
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
  assert.deepEqual(calls[0], {
    method: 'post',
    args: ['/conversations/conversation%2Fid/polls', {
      poll_type: 'quiz', allows_multiple: false, allows_revoting: true, allows_user_options: true,
      open_period_seconds: 3600, encrypted_meta: 'AQID', option_ids: ['a1', 'b2'], correct_option_id: 'a1',
    }, { account, retryOnRateLimit: false }],
  })
  assert.deepEqual(calls[1].args[1].query, { before: 0, limit: 25 })
  assert.deepEqual(calls[2].args[1].query, {})
  assert.deepEqual(calls.slice(3).map(({ args }) => args[0]), [
    '/polls/poll%2Fid', '/polls/poll%2Fid/vote', '/polls/poll%2Fid/stop', '/polls/poll%2Fid',
    '/polls/poll%2Fid/options', '/polls/poll%2Fid/options/new%2Fid',
  ])
  assert.deepEqual(calls[4].args[1], { option_ids: ['a1'] })
  assert.deepEqual(calls[7].args[1], { option_id: 'new-id', encrypted_meta: 'BAUG' })
})
test('channels expose detail, discovery, owner analytics and ownership actions', async () => {
  const { api, calls } = await loadSource('api/channels')
  await api.getChannel(account, 'channel')
  await api.listPublicChannels(account, 100)
  await api.getChannelByHandle(account, 'a/b')
  await api.getChannelAnalytics(account, 'channel')
  await api.transferChannelOwnership(account, 'channel', 'owner')
  await api.deleteChannel(account, 'channel')
  assert.deepEqual(calls.map(({ args }) => args[0]), ['/channels/channel', '/channels/public', '/channels/by-handle/a%2Fb', '/channels/channel/analytics', '/channels/channel/owner', '/channels/channel'])
  assert.deepEqual(calls[4].args[1], { new_owner_account_id: 'owner' })
})

test('account resolution deduplicates and splits more than 200 IDs without losing results', async () => {
  const { api, calls } = await loadSource('api/accounts', (_method, args) => args[1].account_ids.map((accountId) => ({ accountId })))
  const ids = Array.from({ length: 405 }, (_, index) => `account-${index}`)
  const result = await api.getAccountsBatch(account, [...ids, ids[0]])
  assert.equal(result.length, 405)
  assert.deepEqual(calls.map(({ args }) => args[1].account_ids.length), [200, 200, 5])
  await api.getAccountsBatch(account, [])
  assert.equal(calls.length, 3)
})


test('bot management keeps one-time credentials in dedicated mutation responses', async () => {
  const { api, calls } = await loadSource('api/bots')
  await api.listBots(account)
  await api.createBot(account)
  await api.setBotHandle(account, 'bot/id', 'examplebot')
  await api.rotateBotToken(account, 'bot/id')
  await api.deleteBot(account, 'bot/id')
  assert.deepEqual(calls.map(({ args }) => args[0]), ['/bots', '/bots', '/bots/bot%2Fid/profile', '/bots/bot%2Fid/rotate-token', '/bots/bot%2Fid'])
  assert.deepEqual(calls[2].args[1], { handle: 'examplebot' })
})

test('bot pages send both cursor fields, including a zero timestamp', async () => {
  const { api, calls } = await loadSource('api/bots')
  await api.listBotMessages(account, 'bot', { before: 0, beforeId: 'boundary', limit: 200 })
  assert.deepEqual(calls[0].args[1].query, { before: 0, before_id: 'boundary', limit: 200 })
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


test('device history requests preserve session binding and the complete boundary', async () => {
  const { api, calls } = await loadSource('api/conversations')
  await api.getConversationEnvelopes(account, 'chat/id', { before: 1000, beforeId: 'boundary', limit: 500 })
  assert.deepEqual(calls[0], { method: 'get', args: ['/conversations/chat%2Fid/envelopes', { account, query: { before: 1000, before_id: 'boundary', limit: 500 } }] })
})

test('saved history supports the documented envelope_type filter', async () => {
  const { api, calls } = await loadSource('api/saved', () => ({ envelopes: [] }))
  await api.getSavedMessages(account, { before: 1000, beforeId: 'boundary', envelopeType: 1 })
  assert.equal(calls[0].args[1].query.envelope_type, 1)
  assert.equal(calls[0].args[1].query.before_id, 'boundary')
  assert.equal(calls[0].args[1].query.before, 1000)
})


test('channel invitations use the same join contract as groups', async () => {
  const { api, calls } = await loadSource('api/groups', () => ({ conversationId: 'channel' }))
  assert.equal(await api.joinByInvite(account, 'token/value'), 'channel')
  assert.equal(calls[0].args[0], '/invites/join/token%2Fvalue')
})


test('channel reactions use their timestamp/actor cursor rather than the history cursor', async () => {
  const { api, calls } = await loadSource('api/channel_posts')
  await api.listPostReactions(account, 'post/id')
  assert.deepEqual(calls[0], { method: 'get', args: ['/channel-posts/post%2Fid/reactions', { account, query: { limit: 200 } }] })
  await api.listPostReactions(account, 'post/id', { beforeCreatedAt: 0, beforeActorId: 'actor', limit: 100 })
  assert.deepEqual(calls[1].args[1].query, { before_created_at: 0, before_actor_id: 'actor', limit: 100 })
  await api.getChannelPost(account, 'post/id')
  assert.equal(calls[2].args[0], '/channel-posts/post%2Fid')
})
