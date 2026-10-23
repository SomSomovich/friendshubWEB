/** Run: node --test scripts/core-api-identity.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

const root = new URL('../src/api/', import.meta.url)
const binding = await readFile(new URL('../src/wasm/core/friendshub_core_wasm.d.ts', import.meta.url), 'utf8')

const modules = {
  'auth.ts': ['register', 'login', 'loginWithTotp', 'logout', 'getMe'],
  'account_deletion.ts': [
    'initiateAccountDeletion', 'confirmAccountDeletion', 'cancelAccountDeletion', 'getAccountDeletionStatus',
  ],
  'accounts.ts': ['getAccountsBatch'],
  'devices.ts': ['listOwnDevices', 'registerDevice', 'revokeDevice', 'listPeerDevices', 'getPeerBundle'],
  'prekeys.ts': ['uploadPrekeys', 'getPrekeyStatus'],
  'profile.ts': [
    'getProfilePrivacy', 'setProfileHidden', 'setProfileHiddenFromSearch', 'listProfileExceptions',
    'addProfileException', 'removeProfileException', 'setUsername', 'setStatus', 'clearStatus', 'setInvisible',
    'getAllowNudges', 'setAllowNudges', 'getInvisible', 'listPresenceExceptions', 'addPresenceException',
    'removePresenceException', 'getAccountProfile', 'getAccountPresence', 'getProfileFields', 'setProfileFields',
    'getDmPolicy', 'setDmPolicy', 'getGroupAddPolicy', 'setGroupAddPolicy', 'listGroupAddExceptions',
    'addGroupAddException', 'removeGroupAddException',
  ],
  'security.ts': ['listSecurityEvents'],
  'sessions.ts': ['listSessions', 'revokeSession', 'revokeAllSessions'],
  'twofa.ts': ['enrollTotp', 'verifyTotpEnrollment', 'disableTotp'],
}

test('identity and session API wrappers use only named friendshub-core operations', async () => {
  for (const [file, operations] of Object.entries(modules)) {
    const source = await readFile(new URL(file, root), 'utf8')
    assert.match(source, /from ['"]\.\/coreClient['"]/, `${file} imports the core API adapter`)
    assert.doesNotMatch(source, /from ['"]\.\/client['"]/, `${file} has no TypeScript HTTP transport import`)
    assert.doesNotMatch(source, /['"]\/(?:register|login|logout|me|account\/delete|devices|accounts\/|profile\/|2fa\/|sessions|security\/events)/, `${file} has no REST endpoint literals`)

    for (const operation of operations) {
      assert.match(binding, new RegExp(`\\b${operation}\\s*\\(`), `core binding exports ${operation}`)
      assert.match(
        source,
        new RegExp(`callCoreApi(?:<[^>]+>)?\\(\\s*['"]${operation}['"]`),
        `${file} invokes the named ${operation} operation`,
      )
    }
  }
})

test('challenge-session recheck remains delegated through getMe without direct transport', async () => {
  const source = await readFile(new URL('sessionValidation.ts', root), 'utf8')
  assert.doesNotMatch(source, /from ['"]\.\/client['"]/, 'session validation has no TypeScript HTTP transport import')
  assert.match(source, /getMe\(account\)/)
})
