/** Run: node --import tsx --test scripts/wasm-integration-contracts.test.mjs */
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { test } from 'node:test'

test('the About screen has no runtime selector and no persisted client-engine preference', async () => {
  const [about, english, russian] = await Promise.all([
    readFile(new URL('../src/screens/settings/AboutSettingsScreen.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/i18n/en.json', import.meta.url), 'utf8').then(JSON.parse),
    readFile(new URL('../src/i18n/ru.json', import.meta.url), 'utf8').then(JSON.parse),
  ])

  assert.doesNotMatch(about, /SettingsChoice|clientEngine|ClientEnginePreference/u)
  assert.equal(Object.hasOwn(english.settings.about, 'clientEngine'), false)
  assert.equal(Object.hasOwn(russian.settings.about, 'clientEngine'), false)
  await assert.rejects(
    access(new URL('../src/wasm/core/preference.ts', import.meta.url)),
    { code: 'ENOENT' },
  )
})
