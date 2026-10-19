/**
 * Small persistent cache for JSON REST reads. Cache keys contain only hashes,
 * so neither request URLs nor bearer tokens are exposed in Cache Storage keys.
 */
const CACHE_NAME = 'friendshub-rest-v1'
const CACHE_PATH = '/__friendshub_rest_cache__/'
const INVALIDATION_PATH = '_invalidate'
const CACHE_HEADER = 'X-FriendsHub-Cached-At'
const MAX_CACHE_AGE_MS = 30 * 24 * 60 * 60 * 1000
const MAX_ENTRIES_PER_SESSION = 500
const memoryCache = new Map<string, {
  partition: string
  serialized: string
  cachedAt: number
}>()
const memoryInvalidationTimes = new Map<string, number>()

type RestCacheKey = {
  key: string
  partition: string
  sessionToken: string | undefined
}

type CachedRestValue<T> = {
  value: T
  cachedAt: number
}

const partitionByIdentity = new Map<string, Promise<string>>()
const updateListeners = new Map<string, Set<() => void>>()
const pendingNotifications = new Set<string>()
let notificationQueued = false

export async function makeRestCacheKey(
  apiBaseUrl: string,
  requestUrl: string,
  sessionToken: string | undefined,
  deviceNumber: number | undefined,
  preserveWireKeys: boolean,
): Promise<RestCacheKey | null> {
  if (
    typeof window === 'undefined' ||
    typeof caches === 'undefined' ||
    typeof crypto === 'undefined' ||
    crypto.subtle === undefined
  ) {
    return null
  }

  try {
    const base = new URL(apiBaseUrl, window.location.origin)
    const url = new URL(requestUrl, window.location.origin)
    const apiPath = base.pathname.replace(/\/+$/, '')
    if (
      url.origin !== base.origin ||
      apiPath.length === 0 ||
      !url.pathname.startsWith(`${apiPath}/`) ||
      isTransientRestPath(url.pathname.slice(apiPath.length))
    ) {
      return null
    }

    url.searchParams.sort()
    const partition = await getCachePartition(sessionToken, deviceNumber)
    const requestHash = await digest(`${url.href}\n${preserveWireKeys ? 'wire' : 'json'}`)
    return {
      key: new URL(`${CACHE_PATH}${partition}/${requestHash}`, window.location.origin).href,
      partition,
      sessionToken,
    }
  } catch {
    // Cache support is opportunistic; a browser storage restriction must never
    // stop the live request from reaching the API.
    return null
  }
}

export async function readRestCache<T>(key: string): Promise<CachedRestValue<T> | null> {
  const memory = memoryCache.get(key)
  if (memory !== undefined) {
    const invalidatedAt = await getInvalidatedAt(memory.partition)
    const age = Date.now() - memory.cachedAt
    if (age >= 0 && age <= MAX_CACHE_AGE_MS) {
      try {
        return {
          value: JSON.parse(memory.serialized) as T,
          cachedAt: memory.cachedAt < invalidatedAt ? 0 : memory.cachedAt,
        }
      } catch {
        memoryCache.delete(key)
      }
    } else {
      memoryCache.delete(key)
    }
  }

  try {
    const cache = await caches.open(CACHE_NAME)
    const response = await cache.match(key)
    if (response === undefined) return null

    const cachedAt = Number(response.headers.get(CACHE_HEADER))
    const age = Date.now() - cachedAt
    if (!Number.isFinite(cachedAt) || age < 0 || age > MAX_CACHE_AGE_MS) {
      await cache.delete(key)
      return null
    }

    const value = JSON.parse(await response.text()) as T
    const partition = new URL(key).pathname.split('/')[2] ?? 'public'
    memoryCache.set(key, {
      partition,
      serialized: JSON.stringify(value),
      cachedAt,
    })
    const invalidatedAt = await getInvalidatedAt(partition)
    return { value, cachedAt: cachedAt < invalidatedAt ? 0 : cachedAt }
  } catch (cause) {
    console.warn('[cache] a REST response could not be read', cause)
    return null
  }
}

export async function writeRestCache<T>(key: RestCacheKey, value: T): Promise<void> {
  const serialized = JSON.stringify(value)
  if (serialized === undefined || serialized.length > 1_000_000) return

  const cachedAt = Date.now()
  memoryCache.set(key.key, { partition: key.partition, serialized, cachedAt })
  trimMemoryCache(key.partition)

  const cache = await caches.open(CACHE_NAME)
  await cache.put(
    key.key,
    new Response(serialized, {
      headers: {
        'Content-Type': 'application/json',
        [CACHE_HEADER]: String(cachedAt),
      },
    }),
  )
  await trimSessionCache(cache, key.partition)
}

export async function deleteRestCacheEntry(key: string): Promise<void> {
  memoryCache.delete(key)
  try {
    const cache = await caches.open(CACHE_NAME)
    await cache.delete(key)
  } catch (cause) {
    console.warn('[cache] a REST response could not be removed', cause)
  }
}

/** Mark session responses stale while retaining them for the first paint. */
export async function invalidateRestCacheForSession(
  sessionToken: string,
  deviceNumber: number | undefined,
): Promise<void> {
  const partition = await getCachePartition(sessionToken, deviceNumber)
  const invalidatedAt = Date.now()
  memoryInvalidationTimes.set(partition, invalidatedAt)
  const cache = await caches.open(CACHE_NAME)
  await cache.put(
    invalidationKey(partition),
    new Response('', { headers: { [CACHE_HEADER]: String(invalidatedAt) } }),
  )
}

export async function clearRestCacheForSession(
  sessionToken: string,
  deviceNumber: number | undefined,
): Promise<void> {
  if (typeof caches === 'undefined' || typeof crypto === 'undefined' || crypto.subtle === undefined) return
  try {
    const partition = await getCachePartition(sessionToken, deviceNumber)
    const cache = await caches.open(CACHE_NAME)
    const prefix = `${CACHE_PATH}${partition}/`
    memoryInvalidationTimes.delete(partition)
    for (const [key, entry] of memoryCache) {
      if (entry.partition === partition) memoryCache.delete(key)
    }
    const keys = await cache.keys()
    await Promise.all(
      keys
        .filter((request) => new URL(request.url).pathname.startsWith(prefix))
        .map((request) => cache.delete(request)),
    )
  } catch (cause) {
    console.warn('[cache] REST responses for a session could not be cleared', cause)
  }
}

/** Refresh visible stale-while-revalidate resources for the same session. */
export function subscribeRestCacheUpdates(sessionToken: string, listener: () => void): () => void {
  let listeners = updateListeners.get(sessionToken)
  if (listeners === undefined) {
    listeners = new Set()
    updateListeners.set(sessionToken, listeners)
  }
  listeners.add(listener)

  return () => {
    const current = updateListeners.get(sessionToken)
    current?.delete(listener)
    if (current?.size === 0) updateListeners.delete(sessionToken)
  }
}

export function notifyRestCacheUpdated(sessionToken: string | undefined): void {
  if (sessionToken === undefined) return
  pendingNotifications.add(sessionToken)
  if (notificationQueued) return
  notificationQueued = true

  queueMicrotask(() => {
    notificationQueued = false
    for (const token of pendingNotifications) {
      for (const listener of updateListeners.get(token) ?? []) listener()
    }
    pendingNotifications.clear()
  })
}

function isTransientRestPath(path: string): boolean {
  return (
    /^\/accounts\/[^/]+\/devices\/\d+\/bundle$/.test(path) ||
    /^\/attachments\/[^/]+$/.test(path) ||
    /^\/accounts\/[^/]+\/presence$/.test(path) ||
    path === '/webrtc/ice-servers' ||
    path === '/saved/messages' ||
    /^\/conversations\/[^/]+\/envelopes$/.test(path) ||
    /(?:^|\/)getUpdates$/.test(path)
  )
}

async function getCachePartition(
  sessionToken: string | undefined,
  deviceNumber: number | undefined,
): Promise<string> {
  const identity = sessionToken === undefined
    ? 'public'
    : `${sessionToken}\n${deviceNumber ?? ''}`
  let partition = partitionByIdentity.get(identity)
  if (partition === undefined) {
    partition = digest(identity)
    partitionByIdentity.set(identity, partition)
  }
  return partition
}

async function digest(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value)
  const result = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(result), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

async function trimSessionCache(cache: Cache, partition: string): Promise<void> {
  const prefix = `${CACHE_PATH}${partition}/`
  const requests = (await cache.keys()).filter((request) =>
    new URL(request.url).pathname.startsWith(prefix) &&
    new URL(request.url).pathname !== new URL(invalidationKey(partition)).pathname,
  )
  if (requests.length <= MAX_ENTRIES_PER_SESSION) return

  const ordered = await Promise.all(requests.map(async (request) => {
    const response = await cache.match(request)
    const cachedAt = Number(response?.headers.get(CACHE_HEADER))
    return { request, cachedAt: Number.isFinite(cachedAt) ? cachedAt : 0 }
  }))
  ordered.sort((left, right) => left.cachedAt - right.cachedAt)
  await Promise.all(
    ordered
      .slice(0, requests.length - MAX_ENTRIES_PER_SESSION)
      .map(({ request }) => cache.delete(request)),
  )
}

async function getInvalidatedAt(partition: string): Promise<number> {
  const inMemory = memoryInvalidationTimes.get(partition)
  if (inMemory !== undefined) return inMemory
  try {
    const cache = await caches.open(CACHE_NAME)
    const response = await cache.match(invalidationKey(partition))
    const timestamp = Number(response?.headers.get(CACHE_HEADER))
    if (Number.isFinite(timestamp) && timestamp > 0) {
      memoryInvalidationTimes.set(partition, timestamp)
      return timestamp
    }
  } catch {
    // The response itself can still be used; it will revalidate on its normal
    // freshness interval if the invalidation marker is unavailable.
  }
  return 0
}

function invalidationKey(partition: string): string {
  return new URL(`${CACHE_PATH}${partition}/${INVALIDATION_PATH}`, window.location.origin).href
}

function trimMemoryCache(partition: string): void {
  const matching = [...memoryCache.entries()]
    .filter(([, entry]) => entry.partition === partition)
    .sort((left, right) => left[1].cachedAt - right[1].cachedAt)
  for (const [key] of matching.slice(0, Math.max(0, matching.length - MAX_ENTRIES_PER_SESSION))) {
    memoryCache.delete(key)
  }
}
