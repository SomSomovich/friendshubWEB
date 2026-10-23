import { useEffect, useRef } from 'react'
import { ensurePushRegistered, type PushOutcome } from '../pwa/push'
import { useActiveAccount } from './useActiveAccount'

export function getOrStartPushRegistration(
  requests: Map<string, Promise<PushOutcome>>,
  registrationKey: string,
  start: () => Promise<PushOutcome>,
): Promise<PushOutcome> {
  const existing = requests.get(registrationKey)
  if (existing !== undefined) {
    return existing
  }

  const pending = start()
  const request = pending.finally(() => {
    if (requests.get(registrationKey) === request) {
      requests.delete(registrationKey)
    }
  })
  requests.set(registrationKey, request)
  return request
}

/**
 * Re-registers this device's push subscription after a sign-in.
 *
 * The permission survives a logout and so does the browser's own subscription,
 * so this is not an ask — it is telling the server which device to wake, which
 * it has no way to remember across a new session. Once per account per page
 * load: the subscription does not change while the tab lives.
 */
export function usePushRegistration(): void {
  const account = useActiveAccount()
  const accountId = account?.id ?? null
  const sessionToken = account?.sessionToken ?? null
  const deviceNumber = account?.deviceNumber ?? null
  const registeredRef = useRef<string | null>(null)
  const inFlightRef = useRef(new Map<string, Promise<PushOutcome>>())
  const retryAttempts = useRef(new Map<string, number>())

  useEffect(() => {
    if (accountId === null || sessionToken === null || deviceNumber === null) {
      return
    }
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') {
      return
    }

    const registrationAccount = { id: accountId, sessionToken, deviceNumber }
    let cancelled = false
    let retryTimer: ReturnType<typeof setTimeout> | null = null
    const registrationKey = `${accountId}:${sessionToken}:${deviceNumber}`
    const scheduleRetry = (): void => {
      if (cancelled || retryTimer !== null || !navigator.onLine) return
      const attempt = retryAttempts.current.get(registrationKey) ?? 0
      const delay = [1_000, 3_000, 10_000, 30_000][Math.min(attempt, 3)] ?? 30_000
      retryAttempts.current.set(registrationKey, attempt + 1)
      retryTimer = setTimeout(() => {
        retryTimer = null
        register()
      }, delay)
    }
    const register = (): void => {
      if (registeredRef.current === registrationKey) return
      const request = getOrStartPushRegistration(
        inFlightRef.current,
        registrationKey,
        () => ensurePushRegistered(registrationAccount),
      )
      void request
        .then((outcome) => {
          if (cancelled) return
          if (outcome.kind === 'subscribed' || outcome.kind === 'unsupported' ||
            outcome.kind === 'denied' || outcome.kind === 'disabled') {
            registeredRef.current = registrationKey
            retryAttempts.current.delete(registrationKey)
            if (retryTimer !== null) clearTimeout(retryTimer)
            retryTimer = null
          } else {
            scheduleRetry()
          }
        })
        .catch((error: unknown) => {
          // A device that cannot be woken still receives everything over the socket.
          console.warn('[push] the device could not be registered', error)
          scheduleRetry()
        })
    }

    register()
    const onOnline = (): void => {
      if (retryTimer !== null) clearTimeout(retryTimer)
      retryTimer = null
      register()
    }
    window.addEventListener('online', onOnline)
    return () => {
      cancelled = true
      if (retryTimer !== null) clearTimeout(retryTimer)
      window.removeEventListener('online', onOnline)
    }
  }, [accountId, deviceNumber, sessionToken])
}
