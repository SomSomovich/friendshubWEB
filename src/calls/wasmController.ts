import { useUiStore } from '../state/uiStore'
import { getActiveClientOrNull } from '../ws/activeClient'
import { createWasmCallManager, type WasmCallController } from './wasmManager'
import type { Account } from '../types'

type ControllerEntry = {
  accountId: string
  controllerPromise: Promise<WasmCallController>
  creation: Promise<WasmCallController>
  controller: WasmCallController | null
  detachDisconnected: (() => void) | null
  disposed: boolean
  transportLost: boolean
  transportLossHandled: boolean
  controllerDisposed: boolean
  disposal: Promise<void> | null
}

const controllers = new Map<string, ControllerEntry>()
const disposals = new Map<string, { entry: ControllerEntry; promise: Promise<void> }>()

function logDisposalFailure(accountId: string, action: string, error: unknown): void {
  console.warn(`[calls] WASM call controller for ${accountId} could not ${action}`, error)
}

function detachDisconnected(entry: ControllerEntry): void {
  const detach = entry.detachDisconnected
  entry.detachDisconnected = null
  if (detach === null) return
  try {
    detach()
  } catch (error) {
    logDisposalFailure(entry.accountId, 'detach its WebSocket listener', error)
  }
}

function attachDisconnected(entry: ControllerEntry): void {
  const client = getActiveClientOrNull()
  if (client === null || entry.disposed) return

  try {
    entry.detachDisconnected = client.on('disconnected', () => {
      void disposeWasmCallController(entry.accountId, true)
    })
  } catch (error) {
    // A missing listener must not make a successfully initialized call manager
    // unusable. Connection teardown also disposes the per-account controller.
    console.warn(`[calls] WASM call controller for ${entry.accountId} could not observe WebSocket loss`, error)
  }
}

function markTransportLost(entry: ControllerEntry): void {
  const controller = entry.controller
  if (
    controller === null ||
    entry.controllerDisposed ||
    !entry.transportLost ||
    entry.transportLossHandled
  ) return
  entry.transportLossHandled = true
  try {
    controller.transportLost()
  } catch (error) {
    logDisposalFailure(entry.accountId, 'handle WebSocket loss', error)
  }
}

function disposeResolvedController(entry: ControllerEntry): void {
  const controller = entry.controller
  if (controller === null) return
  markTransportLost(entry)

  if (entry.controllerDisposed) return
  entry.controllerDisposed = true
  try {
    controller.dispose()
  } catch (error) {
    logDisposalFailure(entry.accountId, 'release its resources', error)
  }
}

/**
 * Returns the one WASM call controller for an account, creating it on demand.
 * Concurrent callers share the same initialization promise.
 */
export function getWasmCallController(account: Account): Promise<WasmCallController> {
  const existing = controllers.get(account.id)
  if (existing !== undefined) return existing.controllerPromise

  const disposing = disposals.get(account.id)
  if (disposing !== undefined) {
    return disposing.promise.then(() => getWasmCallController(account))
  }

  // Promise callbacks run in a microtask, so `entry` is assigned and published
  // before initialization starts while still letting its handlers close over it.
  const entry = {} as ControllerEntry
  const creation = Promise.resolve()
    .then(() => createWasmCallManager(account))
    .then((controller) => {
      entry.controller = controller
      if (!entry.disposed && controllers.get(entry.accountId) === entry) {
        attachDisconnected(entry)
      }
      return controller
    })
    .catch((error: unknown) => {
      detachDisconnected(entry)
      if (controllers.get(entry.accountId) === entry) controllers.delete(entry.accountId)
      throw error
    })

  const controllerPromise = creation.then((controller) => {
    if (entry.disposed || controllers.get(entry.accountId) !== entry) {
      throw new Error(`[calls] WASM call controller for ${entry.accountId} was disposed during initialization`)
    }
    return controller
  })

  Object.assign(entry, {
    accountId: account.id,
    controllerPromise,
    creation,
    controller: null,
    detachDisconnected: null,
    disposed: false,
    transportLost: false,
    transportLossHandled: false,
    controllerDisposed: false,
    disposal: null,
  } satisfies ControllerEntry)
  // Publish before async initialization starts so concurrent callers share it.
  controllers.set(account.id, entry)

  return entry.controllerPromise
}

/** Returns a controller only after its asynchronous initialization has finished. */
export function getExistingWasmCallController(accountId: string): WasmCallController | null {
  const entry = controllers.get(accountId)
  return entry !== undefined && !entry.disposed ? entry.controller : null
}

/** Returns the initialized controller for the account currently selected in the UI. */
export function getCurrentWasmCallController(): WasmCallController | null {
  const accountId = useUiStore.getState().activeAccountId
  return accountId === null ? null : getExistingWasmCallController(accountId)
}

/**
 * Detaches the push listener and releases the account's manager. Calls can race
 * with initialization; in that case disposal waits for creation and immediately
 * releases the resulting manager. Repeated disposal requests share one promise.
 */
export function disposeWasmCallController(accountId: string, transportLost: boolean): Promise<void> {
  const entry = controllers.get(accountId)
  if (entry === undefined) {
    const disposing = disposals.get(accountId)
    if (disposing === undefined) return Promise.resolve()
    disposing.entry.transportLost ||= transportLost
    markTransportLost(disposing.entry)
    return disposing.promise
  }

  entry.disposed = true
  entry.transportLost ||= transportLost
  controllers.delete(accountId)
  detachDisconnected(entry)

  if (entry.disposal !== null) return entry.disposal

  const disposalEntry = { entry, promise: Promise.resolve() }
  const disposal = entry.creation
    .then(() => {
      disposeResolvedController(entry)
    })
    .catch((error: unknown) => {
      // Initialization errors are already surfaced to the creator. There is no
      // manager to release, but a racing teardown must still settle cleanly.
      logDisposalFailure(accountId, 'finish initialization before disposal', error)
    })
    .finally(() => {
      if (disposals.get(accountId) === disposalEntry) disposals.delete(accountId)
    })

  disposalEntry.promise = disposal
  entry.disposal = disposal
  disposals.set(accountId, disposalEntry)
  return disposal
}
