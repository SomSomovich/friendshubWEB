/** Run: node --import tsx --test scripts/bot-messages-regressions.test.mjs */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mergeBotMessages } from '../src/utils/botMessages.ts'

const cached = {
  id: 'message-1', botId: 'bot-1', senderAccountId: 'account-1', direction: 'from_bot',
  text: 'edited text', replyToId: null, replyMarkup: null, isDeleted: false,
  createdAt: 10, editedAt: 20,
}

test('authoritative history tombstone overrides a cached edit', () => {
  const [message] = mergeBotMessages([cached], [{
    ...cached, text: '', isDeleted: true, editedAt: null, deletedAt: 30,
  }])
  assert.equal(message.isDeleted, true)
  assert.equal(message.text, '')
})
