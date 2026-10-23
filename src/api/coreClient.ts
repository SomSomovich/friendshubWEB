import { announceSessionExpired } from '../auth/sessionEvents'
import type { Account } from '../types'
import { API_BASE_URL } from './config'
import { ApiError } from './errors'
import { notifyRestCacheUpdated } from './restCache'
import { loadCoreWasm, type CoreWasmExports } from '../wasm/core/index'

export type CoreApiOptions = {
  token?: string
  deviceNumber?: number
  account?: Pick<Account, 'sessionToken' | 'deviceNumber'>
  timeoutMs?: number
  retryOnRateLimit?: boolean
  sessionExpiryOn401?: boolean
  signal?: AbortSignal
  responseType?: 'json' | 'bytes'
  /** API root override used by local contract tests and alternate deployments. */
  baseUrl?: string
}

type CoreApiMethod = (...args: unknown[]) => Promise<unknown>
type CoreApiRuntime = Pick<CoreWasmExports, 'BrowserApi'>
type CoreApiLoader = () => Promise<CoreApiRuntime>

/**
 * Calls an operation implemented by friendshub-core's named browser API.
 * Route construction, protobuf codecs, HTTP policy and response conversion
 * stay inside the Rust library; WEB passes operation data and owns UI state.
 */
export async function callCoreApi<T>(
  operation: string,
  args: readonly unknown[] = [],
  options: CoreApiOptions = {},
): Promise<T> {
  return createCoreApiCaller(loadCoreWasm)(operation, args, options) as Promise<T>
}

/** Injection point for deterministic tests of the actual operation adapter. */
export function createCoreApiCaller(load: CoreApiLoader) {
  return async function invokeCoreApi(
    operation: string,
    args: readonly unknown[] = [],
    options: CoreApiOptions = {},
  ): Promise<unknown> {
    let client: InstanceType<CoreWasmRuntime['BrowserApi']> | null = null
    try {
      const core = await load()
      client = new core.BrowserApi(options.baseUrl ?? API_BASE_URL)
      if (options.timeoutMs !== undefined) client.setTimeoutMs(options.timeoutMs)
      setRetryPolicy(client, options.retryOnRateLimit !== false)

      const token = options.token ?? options.account?.sessionToken
      if (token !== undefined) {
        client.setSession(token, options.deviceNumber ?? options.account?.deviceNumber ?? null)
      }
      setMutationCallback(client, () => notifyRestCacheUpdated(token))

      const method = (client as unknown as Record<string, unknown>)[operation]
      if (typeof method !== 'function') {
        throw new ApiError({
          status: 501,
          code: 'unsupported_operation',
          message: `friendshub-core does not export the ${operation} API operation`,
          details: { operation },
        })
      }

      const forwardedArgs = withAbortSignal(args, options.signal)
      const result = await (method as CoreApiMethod).apply(client, forwardedArgs)
      return result === null || result === undefined ? undefined : result
    } catch (cause) {
      const error = toApiError(cause)
      if (error.status === 401 && options.sessionExpiryOn401 !== false) {
        announceSessionExpired(options.token ?? options.account?.sessionToken ?? null)
      }
      throw error
    } finally {
      client?.free()
    }
  }
}

type CoreWasmRuntime = CoreApiRuntime

function withAbortSignal(args: readonly unknown[], signal: AbortSignal | undefined): unknown[] {
  const forwarded = [...args]
  if (signal === undefined) return forwarded

  const inputIndex = isRecord(forwarded[0]) || forwarded[0] === null || forwarded[0] === undefined
    ? 0
    : isRecord(forwarded[1]) ? 1 : -1
  if (inputIndex === -1) return forwarded

  const input = forwarded[inputIndex]
  if (input === undefined || input === null) {
    forwarded[inputIndex] = { signal }
  } else if (isRecord(input)) {
    forwarded[inputIndex] = { ...input, signal }
  }
  return forwarded
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function setRetryPolicy(client: InstanceType<CoreWasmRuntime['BrowserApi']>, enabled: boolean): void {
  const setter = (client as unknown as Record<string, unknown>)['setRetryOnRateLimit']
  if (typeof setter === 'function') {
    (setter as (enabled: boolean) => void).call(client, enabled)
  }
}

function setMutationCallback(
  client: InstanceType<CoreWasmRuntime['BrowserApi']>,
  callback: () => void,
): void {
  const setter = (client as unknown as Record<string, unknown>)['setMutationCallback']
  if (typeof setter === 'function') {
    (setter as (callback: () => void) => void).call(client, callback)
  }
}

function toApiError(cause: unknown): ApiError {
  if (cause instanceof ApiError) return cause
  if (typeof cause === 'object' && cause !== null) {
    const value = cause as Record<string, unknown>
    const status = value['status']
    const code = value['code']
    const message = value['message']
    if (typeof status === 'number' && typeof code === 'string' && typeof message === 'string') {
      const retryAfterMs = typeof value['retryAfterMs'] === 'number' && Number.isFinite(value['retryAfterMs'])
        ? Math.max(0, value['retryAfterMs'])
        : null
      const retryAfterSeconds = typeof value['retryAfterSeconds'] === 'number' && Number.isFinite(value['retryAfterSeconds'])
        ? Math.max(0, value['retryAfterSeconds'])
        : retryAfterMs === null ? null : Math.ceil(retryAfterMs / 1000)
      return new ApiError({
        status,
        code,
        message,
        details: value['details'] ?? value['body'] ?? null,
        retryAfterMs,
        retryAfterSeconds,
        cause,
      })
    }
  }

  return new ApiError({
    status: 0,
    code: 'network',
    message: cause instanceof Error ? cause.message : String(cause),
    details: null,
    cause,
  })
}
