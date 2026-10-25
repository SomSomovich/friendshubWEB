import { loadCoreWasm, type CoreWasmExports, type CoreWasmInitInput } from './core/index'
import { WasmError, toWasmError } from './errors'

/** Initialization input accepted by the shared core browser binding. */
export type WasmInitInput = CoreWasmInitInput

/** Initializes the library's shared WASM instance. */
export async function initWasm(input?: WasmInitInput): Promise<void> {
  try {
    await loadCoreWasm(input)
  } catch (error) {
    throw toWasmError(error, 'init')
  }
}

/** Runs one operation against friendshub-core and normalizes its JS errors. */
export async function callCore<T>(
  operation: string,
  invoke: (core: CoreWasmExports) => T,
): Promise<T> {
  try {
    return invoke(await loadCoreWasm())
  } catch (error) {
    throw toWasmError(error, operation)
  }
}

/** The server accepts registration IDs in the 14-bit range. */
export function assertRegistrationId(registrationId: number, operation: string): void {
  if (!Number.isInteger(registrationId) || registrationId < 0 || registrationId > 16_383) {
    throw new WasmError(
      `registration_id must be an integer in 0..16383, got ${registrationId}`,
      { operation, code: 'invalid_argument' },
    )
  }
}

/** Prekey generation must request at least one one-time key. */
export function assertPrekeyCount(count: number): void {
  if (!Number.isInteger(count) || count < 1) {
    throw new WasmError(`prekey count must be a positive integer, got ${count}`, {
      operation: 'generate_prekeys',
      code: 'invalid_argument',
    })
  }
}

/** Converts WEB's safe integer chunk index to wasm-bindgen's u64 BigInt. */
export function toChunkIndex(chunkIndex: number, operation: string): bigint {
  if (!Number.isSafeInteger(chunkIndex) || chunkIndex < 0) {
    throw new WasmError(
      `chunk_index must be a non-negative safe integer, got ${chunkIndex}`,
      { operation, code: 'invalid_argument' },
    )
  }
  return BigInt(chunkIndex)
}
