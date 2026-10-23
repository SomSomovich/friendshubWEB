import { useCallback, useEffect, useState } from 'react'
import { ApiError } from '../api/errors'
import { subscribeRestCacheUpdates } from '../api/restCache'
import { getSetting, deleteSetting, setSetting } from '../storage/settings'
import type { Account } from '../types'
import { describeCause } from '../utils/errors'

export type AccountResourceOptions = {
  /** Show a saved response while refreshing. Disable for private membership data. */
  staleWhileRevalidate?: boolean
  /** A 404 means the saved resource is no longer visible to this account. */
  clearCacheOnNotFound?: boolean
  /** Stable namespace for persisted values when one resource id has several shapes. */
  cacheScope?: string
}

export function accountResourceCacheKey(
  account: Pick<Account, 'id'>,
  resourceId: string,
  cacheScope: string,
): string {
  return `resource-cache:${account.id}:${cacheScope}:${resourceId}`
}

/** Remote panels never display another account's data while a new read is pending. */
export function useAccountResource<T>(
  account: Account | null,
  load: (account: Account) => Promise<T>,
  resourceId = '',
  options: AccountResourceOptions = {},
) {
  const key = account === null ? `no-account:${resourceId}` : `${account.id}:${account.sessionToken}:${resourceId}`
  const cacheKey = account === null ? null : accountResourceCacheKey(
    account,
    resourceId,
    options.cacheScope ?? (load.name || 'resource'),
  )
  const staleWhileRevalidate = options.staleWhileRevalidate ?? true
  const clearCacheOnNotFound = options.clearCacheOnNotFound ?? true
  const [result, setResult] = useState<{
    key: string
    data: T | null
    error: string | null
    notFound: boolean
  } | null>(null)
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    if (account === null || cacheKey === null) return

    let cancelled = false
    let remoteSettled = false
    const unsubscribe = subscribeRestCacheUpdates(account.sessionToken, () => {
      if (!cancelled) setRevision((value) => value + 1)
    })

    const cached = staleWhileRevalidate
      ? getSetting(cacheKey)
          .then((serialized) => {
            if (cancelled || serialized === null) return null
            try {
              return JSON.parse(serialized) as T
            } catch (cause) {
              console.warn('[cache] a saved resource could not be decoded', cause)
              return null
            }
          })
          .catch((cause: unknown) => {
            console.warn('[cache] a saved resource could not be read', cause)
            return null
          })
      : Promise.resolve(null)

    void load(account).then((data) => {
      remoteSettled = true
      if (cancelled) return
      setResult({ key, data, error: null, notFound: false })
      void setSetting(cacheKey, JSON.stringify(data)).catch((cause: unknown) => {
        console.warn('[cache] a resource could not be saved', cause)
      })
    }).catch(async (cause: unknown) => {
      remoteSettled = true
      if (cause instanceof ApiError && cause.status === 404) {
        if (clearCacheOnNotFound) {
          void deleteSetting(cacheKey).catch((cacheError: unknown) => {
            console.warn('[cache] an inaccessible resource could not be cleared', cacheError)
          })
        }
        if (!cancelled) {
          setResult({ key, data: null, error: describeCause(cause), notFound: true })
        }
        return
      }

      const stale = await cached
      if (!cancelled) {
        const message = describeCause(cause)
        if (stale !== null) {
          console.warn('[cache] showing a saved resource because refresh failed', cause)
        }
        setResult({ key, data: stale, error: stale === null ? message : null, notFound: false })
      }
    })

    void cached.then((data) => {
      if (!cancelled && !remoteSettled && data !== null) {
        setResult((current) => current?.key === key && current.data !== null
          ? current
          : { key, data, error: null, notFound: false })
      }
    })
    return () => {
      cancelled = true
      unsubscribe()
    }
  }, [account, cacheKey, clearCacheOnNotFound, key, load, revision, staleWhileRevalidate])

  const reload = useCallback(() => {
    setRevision((value) => value + 1)
  }, [])

  const replace = useCallback((data: T) => {
    setResult({ key, data, error: null, notFound: false })
    if (cacheKey !== null) {
      void setSetting(cacheKey, JSON.stringify(data)).catch((cause: unknown) => {
        console.warn('[cache] a resource could not be saved', cause)
      })
    }
    setRevision((value) => value + 1)
  }, [cacheKey, key])

  return {
    data: result?.key === key ? result.data : null,
    error: result?.key === key ? result.error : null,
    notFound: result?.key === key ? result.notFound : false,
    reload,
    replace,
  }
}
