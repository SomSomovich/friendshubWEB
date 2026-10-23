/** Run: node --import tsx --test scripts/core-api-bot-push.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

const botApi = await readFile(new URL('../src/api/botApi.ts', import.meta.url), 'utf8')
const pushApi = await readFile(new URL('../src/pwa/push.ts', import.meta.url), 'utf8')
const binding = await readFile(new URL('../src/wasm/core/friendshub_core_wasm.d.ts', import.meta.url), 'utf8')

test('bot requests use named core operations and keep the bot token out of WEB transport code', () => {
  assert.match(botApi, /callCoreApi<BotUpdatesResponse>\(\s*'getBotUpdates'/u)
  assert.match(botApi, /callCoreApi<number>\(\s*'pollBotUpdates'/u)
  assert.match(botApi, /callCoreApi<void>\('answerBotCallbackQuery'/u)
  assert.doesNotMatch(botApi, /from ['"]\.\/client['"]/u)
  assert.doesNotMatch(botApi, /\/api\/bot\/v1|\/getUpdates|\/answerCallbackQuery/u)
  assert.doesNotMatch(botApi, /while\s*\(/u)
  assert.doesNotMatch(botApi, /offset\s*=\s*Math\.max/u)
  assert.match(binding, /getBotUpdates\(/u)
  assert.match(binding, /pollBotUpdates\(/u)
  assert.match(binding, /answerBotCallbackQuery\(/u)
})

test('push server requests use named core operations while browser subscription APIs stay in WEB', () => {
  assert.match(pushApi, /callCoreApi<string \| null>\('getPushVapidKey'/u)
  assert.match(pushApi, /callCoreApi<void>\(\s*'subscribePush'/u)
  assert.match(pushApi, /callCoreApi<void>\('unsubscribePush'/u)
  assert.doesNotMatch(pushApi, /from ['"]\.\.\/api\/client['"]/u)
  assert.doesNotMatch(pushApi, /\/push\/vapid|\/push\/subscribe/u)
  assert.match(pushApi, /readEnvVar\('VITE_VAPID_PUBLIC_KEY'/u)
  assert.match(binding, /getPushVapidKey\(/u)
  assert.match(binding, /subscribePush\(/u)
  assert.match(binding, /unsubscribePush\(/u)
  assert.match(pushApi, /pushManager\.getSubscription\(\)/u)
  assert.match(pushApi, /pushManager\.subscribe\(/u)
  assert.match(pushApi, /subscription\.unsubscribe\(\)/u)
})
