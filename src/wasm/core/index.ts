/**
 * Lazy loader for the friendshub-core browser binding.
 *
 * Importing this module does not initialize WASM. The application loads the
 * binding when it needs a core-owned REST, push, or RTC operation.
 */
export type CoreWasmInitInput = import('./friendshub_core_wasm.js').InitInput
export type CoreWasmExports = typeof import('./friendshub_core_wasm.js')
export type {
  BrowserApi,
  BrowserCallManager,
  BrowserPushClient,
  BrowserRestClient,
  BrowserRtcManager,
} from './friendshub_core_wasm.js'

let initialization: Promise<CoreWasmExports> | null = null

/**
 * Loads and initializes the generated browser module once. Failed loads are
 * retryable, so a transient network or asset error does not poison the page.
 */
export function loadCoreWasm(input?: CoreWasmInitInput): Promise<CoreWasmExports> {
  if (initialization !== null) return initialization

  initialization = (async () => {
    const module = await import('./friendshub_core_wasm.js')
    await module.default(input === undefined ? undefined : { module_or_path: input })
    return module
  })().catch((error: unknown) => {
    initialization = null
    throw error
  })

  return initialization
}
