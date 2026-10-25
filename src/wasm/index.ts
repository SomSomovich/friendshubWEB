import {
  mapEncryptResult,
  mapGeneratedPrekeys,
  mapIdentityChanges,
  mapPrekeyCounts,
  parseWith,
} from './parse'
import { assertPrekeyCount, assertRegistrationId, callCore } from './runtime'
import type {
  EncryptResult,
  GeneratedPrekeys,
  IdentityChange,
  IdentityPair,
  PrekeyCounts,
} from './types'

/**
 * Typed facade over the WASM crypto module. Every function is async even though
 * the module is synchronous: the UI and orchestration layers should not depend
 * on that implementation detail.
 *
 * Nothing cryptographic is implemented here — the module owns all key material
 * and session state (see WASM_API.txt).
 */

export { WasmError } from './errors'
export type { WasmErrorCode } from './errors'
export { initWasm } from './runtime'
export type { WasmInitInput } from './runtime'
export * from './groups'
export * from './attachments'
export type {
  AttachmentKey,
  EncryptResult,
  GeneratedPrekeys,
  IdentityChange,
  IdentityPair,
  PrekeyCounts,
  PrekeyRef,
} from './types'

// =============================================================================
// Lifecycle
// =============================================================================

/** Smoke test: proves the module is instantiated and callable. */
export function ping(): Promise<string> {
  return callCore('ping', (core) => core.ping())
}

/**
 * Creates the account's identity key pair and keeps it in module state.
 *
 * The public half is read back through `local_identity_public` rather than
 * sliced off the returned blob: the blob is the module's own serialization
 * format, and splitting it by assumption is what the known `snapshot`/`restore`
 * mismatch (69 bytes produced, 65 expected) makes unsafe.
 */
export function generateIdentity(
  accountId: string,
  registrationId: number,
): Promise<IdentityPair> {
  return callCore('generate_identity', (core) => {
    assertRegistrationId(registrationId, 'generate_identity')
    const keyPairHex = core.generate_identity(accountId, registrationId)
    return { publicKeyHex: core.local_identity_public(accountId), keyPairHex }
  })
}

/** Loads a key pair previously produced by `generate_identity` or `snapshot`. */
export function loadIdentity(
  accountId: string,
  keyPairHex: string,
  registrationId: number,
): Promise<void> {
  return callCore('load_identity', (core) => {
    assertRegistrationId(registrationId, 'load_identity')
    core.load_identity(accountId, keyPairHex, registrationId)
  })
}

/** The 33-byte public identity key in hex — the value `POST /devices` takes. */
export function localIdentityPublic(accountId: string): Promise<string> {
  return callCore('local_identity_public', (core) => core.local_identity_public(accountId))
}

/**
 * Serializes all state for one account to JSON. The caller persists it; the
 * module never touches storage.
 */
export function snapshot(accountId: string): Promise<string> {
  return callCore('snapshot', (core) => core.snapshot(accountId))
}

export function restore(accountId: string, snapshotJson: string): Promise<void> {
  return callCore('restore', (core) => {
    core.restore(accountId, snapshotJson)
  })
}

/** Wipes the account's state. Call on logout. */
export function reset(accountId: string): Promise<void> {
  return callCore('reset', (core) => {
    core.reset(accountId)
  })
}

// =============================================================================
// Prekeys
// =============================================================================

/**
 * Generates one-time prekeys plus a signed prekey and the Kyber last-resort
 * key. Send the result to `POST /devices/me/prekeys` unchanged.
 */
export function generatePrekeys(accountId: string, count: number): Promise<GeneratedPrekeys> {
  return callCore('generate_prekeys', (core) => {
    assertPrekeyCount(count)
    return parseWith(
      'generate_prekeys',
      core.generate_prekeys(accountId, count),
      mapGeneratedPrekeys,
    )
  })
}

/** Local pool sizes; the server keeps its own counts (see
 *  `GET /devices/me/prekeys/status`) and both are needed to decide on a refill. */
export function prekeyCounts(accountId: string): Promise<PrekeyCounts> {
  return callCore('prekey_counts', (core) =>
    parseWith('prekey_counts', core.prekey_counts(accountId), mapPrekeyCounts),
  )
}

// =============================================================================
// Pairwise sessions
// =============================================================================

/**
 * Establishes an outbound session with one device of a peer.
 *
 * `bundleJson` is the `GET /accounts/{id}/devices/{n}/bundle` response verbatim:
 * the module parses it itself, so the bridge never has to model its shape.
 */
export function establishSession(
  accountId: string,
  peerAccountId: string,
  peerDeviceNumber: number,
  localDeviceNumber: number,
  bundleJson: string,
): Promise<void> {
  return callCore('establish_session', (core) => {
    core.establish_session(accountId, peerAccountId, peerDeviceNumber, localDeviceNumber, bundleJson)
  })
}

/**
 * Encrypts for one device. `plaintextHex` is raw UTF-8 for `ENVELOPE_TYPE_MESSAGE`
 * (use `utf8ToHex`) and JSON for sync/edit/reaction payloads.
 */
export function encrypt(
  accountId: string,
  peerAccountId: string,
  peerDeviceNumber: number,
  localDeviceNumber: number,
  plaintextHex: string,
): Promise<EncryptResult> {
  return callCore('encrypt', (core) =>
    parseWith(
      'encrypt',
      core.encrypt(accountId, peerAccountId, peerDeviceNumber, localDeviceNumber, plaintextHex),
      mapEncryptResult,
    ),
  )
}

/** Decrypts one incoming pairwise envelope. Returns hex-encoded plaintext. */
export function decrypt(
  accountId: string,
  senderAccountId: string,
  senderDeviceNumber: number,
  localDeviceNumber: number,
  ciphertextHex: string,
  isPrekeyMessage: boolean,
): Promise<string> {
  return callCore('decrypt', (core) =>
    core.decrypt(
      accountId,
      senderAccountId,
      senderDeviceNumber,
      localDeviceNumber,
      ciphertextHex,
      isPrekeyMessage,
    ),
  )
}

// =============================================================================
// Identity changes (TOFU warnings)
// =============================================================================

/** Peer identity keys that changed. Non-empty means the user must be warned. */
export function identityChanges(accountId: string): Promise<IdentityChange[]> {
  return callCore('identity_changes', (core) =>
    parseWith('identity_changes', core.identity_changes(accountId), mapIdentityChanges),
  )
}

/** Clears the log once the user has acknowledged it. */
export function clearIdentityChanges(accountId: string): Promise<void> {
  return callCore('clear_identity_changes', (core) => {
    core.clear_identity_changes(accountId)
  })
}
