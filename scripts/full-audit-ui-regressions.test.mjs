import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

const preferences = new Map()
const documentAttributes = new Map()
globalThis.window = {
  addEventListener() {},
  localStorage: {
    getItem: (key) => preferences.get(key) ?? null,
    setItem: (key, value) => preferences.set(key, value),
    removeItem: (key) => preferences.delete(key),
  },
}
globalThis.document = {
  documentElement: {
    lang: 'ru',
    getAttribute: (key) => documentAttributes.get(key) ?? null,
    setAttribute: (key, value) => documentAttributes.set(key, value),
  },
  querySelector: () => null,
}
Object.defineProperty(globalThis, 'navigator', {
  configurable: true,
  value: { language: 'ru' },
})

const [{ iceServerRefreshAt }, { groupScheduled }, { accountResourceCacheKey }] = await Promise.all([
  import('../src/calls/iceServers.ts'),
  import('../src/utils/scheduledMessages.ts'),
  import('../src/hooks/useAccountResource.ts'),
])
const { assertActiveClientAccount, requireActiveClientForAccount, setActiveClient } = await import('../src/ws/activeClient.ts')

const account = { id: 'account-a', sessionToken: 'session', deviceNumber: 1 }

test('ICE credential cache refreshes no later than the credential expiry', () => {
  assert.equal(iceServerRefreshAt(10, 1_000), 1_000)
  assert.equal(iceServerRefreshAt(300, 1_000), 241_000)
  assert.equal(iceServerRefreshAt(0, 1_000), 541_000)
})

test('scheduled device envelopes from one logical send share one cancellable row', () => {
  const messages = groupScheduled([
    { envelopeId: 'e1', conversationId: 'room', recipientAccountId: 'peer', recipientDeviceNumber: 1, envelopeType: 1, clientTimestamp: 100, sendAt: 200 },
    { envelopeId: 'e2', conversationId: 'room', recipientAccountId: 'peer', recipientDeviceNumber: 2, envelopeType: 1, clientTimestamp: 100, sendAt: 200 },
    { envelopeId: 'e3', conversationId: 'room', recipientAccountId: 'peer', recipientDeviceNumber: 2, envelopeType: 1, clientTimestamp: 101, sendAt: 200 },
  ], 'room')

  assert.equal(messages.length, 2)
  assert.deepEqual(messages[0].envelopeIds, ['e1', 'e2'])
  assert.deepEqual(messages[1].envelopeIds, ['e3'])
})

test('scheduled groups remain separate when same-second sends share the visible fields', () => {
  const messages = groupScheduled([
    { envelopeId: 'first-device-1', conversationId: 'room', recipientAccountId: 'peer', recipientDeviceNumber: 1, envelopeType: 1, clientTimestamp: 100, sendAt: 200 },
    { envelopeId: 'second-device-1', conversationId: 'room', recipientAccountId: 'peer', recipientDeviceNumber: 1, envelopeType: 1, clientTimestamp: 100, sendAt: 200 },
    { envelopeId: 'first-device-2', conversationId: 'room', recipientAccountId: 'peer', recipientDeviceNumber: 2, envelopeType: 1, clientTimestamp: 100, sendAt: 200 },
    { envelopeId: 'second-device-2', conversationId: 'room', recipientAccountId: 'peer', recipientDeviceNumber: 2, envelopeType: 1, clientTimestamp: 100, sendAt: 200 },
  ], 'room')

  assert.equal(messages.length, 2)
  assert.deepEqual(messages.map((message) => message.envelopeIds), [
    ['first-device-1', 'first-device-2'],
    ['second-device-1', 'second-device-2'],
  ])
})

test('persistent account resources have independent explicit schema scopes', () => {
  assert.notEqual(
    accountResourceCacheKey(account, 'same-post', 'channel-post-reactions'),
    accountResourceCacheKey(account, 'same-post', 'channel-post-detail'),
  )
})

test('camera, folder, reaction, and deletion interactions guard their async or unknown state', async () => {
  const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')
  const [camera, folder, reactions, menuItems, messageReactions, ownership, postModal, scheduledDialog] = await Promise.all([
    read('../src/components/chat/CameraCaptureDialog.tsx'),
    read('../src/components/layout/ChatFolderDialog.tsx'),
    read('../src/components/conversation/ChannelPostCard.tsx'),
    read('../src/components/ui/MenuItems.tsx'),
    read('../src/components/chat/MessageReactions.tsx'),
    read('../src/components/conversation/ConversationOwnershipPanel.tsx'),
    read('../src/components/conversation/ChannelPostModal.tsx'),
    read('../src/components/chat/ScheduledMessagesDialog.tsx'),
  ])

  assert.match(camera, /captureGenerationRef/)
  assert.match(camera, /captureGenerationRef\.current\s*!==\s*generation/)
  assert.match(camera, /onCapture\([\s\S]*?\n\s*close\(\)/)
  assert.match(folder, /value=\{name\}[\s\S]*?disabled=\{busy\}/)
  assert.match(folder, /checked=\{checked\}[\s\S]*?disabled=\{busy\}/)
  assert.match(reactions, /disabled=\{busy\s*\|\|\s*resource\.data\s*===\s*null\}/)
  assert.match(menuItems, /disabled=\{reaction\.disabled\s*===\s*true\}/)
  assert.match(messageReactions, /disabled=\{disabled\}/)
  assert.match(ownership, /cleanupError[\s\S]*PanelError/)
  assert.match(ownership, /if\s*\(!serverDeleted\.current\)[\s\S]*serverDeleted\.current\s*=\s*true[\s\S]*finishLocalDeletion\(\)/)
  assert.match(ownership, /onRetry=\{\(\)\s*=>\s*\{\s*void finishLocalDeletion\(\)\s*\}\}/)
  assert.match(postModal, /const reactionPageKey = JSON\.stringify\(data\.data\?\.reactions\.map/)
  assert.match(postModal, /<ReactionPages key=\{reactionPageKey\}/)
  assert.match(postModal, /if\s*\(!active\.current\) return/)
  assert.match(scheduledDialog, /message\.envelopeIds\.map\(\(id\)\s*=>\s*cancelScheduled\(account, id\)\)/)
})

test('failed conversation refresh is observable and each creation/join flow stops before navigation', async () => {
  const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')
  const [store, discover, invite, group, channel] = await Promise.all([
    read('../src/state/accountStore.ts'),
    read('../src/screens/DiscoverScreen.tsx'),
    read('../src/screens/JoinInviteScreen.tsx'),
    read('../src/screens/CreateGroupScreen.tsx'),
    read('../src/screens/CreateChannelScreen.tsx'),
  ])

  assert.match(store, /loadConversations:\s*\(\)\s*=>\s*Promise<boolean>/)
  assert.match(store, /async loadConversations\(\)[\s\S]*?return true[\s\S]*?catch \(error\)[\s\S]*?return false/)
  assert.match(discover, /pendingRefreshRef[\s\S]*?loadConversations\(\)[\s\S]*?if\s*\(!refreshed\)/)
  assert.match(invite, /syncFailed[\s\S]*?loadConversations\(\)[\s\S]*?if\s*\(!refreshed\)/)
  assert.match(group, /pendingConversationId[\s\S]*?loadConversations\(\)[\s\S]*?if\s*\(!refreshed\)/)
  assert.match(channel, /pendingConversationId[\s\S]*?loadConversations\(\)[\s\S]*?if\s*\(!refreshed\)/)
})

test('messages cannot use the singleton WebSocket when it belongs to a different account', async () => {
  const store = await readFile(new URL('../src/state/accountStore.ts', import.meta.url), 'utf8')
  assert.ok((store.match(/assertActiveClientAccount\(account\.id\)/g) ?? []).length >= 6)

  const socket = { isConnected: true }
  try {
    setActiveClient(socket, 'account-a')
    assert.doesNotThrow(() => assertActiveClientAccount('account-a'))
    assert.throws(() => assertActiveClientAccount('account-b'), /another account/)
    assert.equal(requireActiveClientForAccount('account-a'), socket)
    assert.throws(() => requireActiveClientForAccount('account-b'), /another account/)
  } finally {
    setActiveClient(null)
  }
})

test('static Open Graph image is an absolute URL on the canonical frontend origin', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8')
  assert.match(html, /<meta\s+property="og:image"\s+content="https:\/\/fh\.somuch-system\.ru\/icons\/icon-512\.png"\s*\/>/)
})
