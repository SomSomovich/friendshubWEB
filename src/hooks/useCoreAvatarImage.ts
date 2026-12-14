import { useEffect, useRef, useState } from 'react'
import { ApiError } from '../api/errors'
import { avatarImageInput } from '../api/avatars'
import { callCoreApi } from '../api/coreClient'
import type { Account } from '../types'

type AvatarAccount = Pick<Account, 'sessionToken' | 'deviceNumber'>

/** Loads API avatar references through friendshub-core, which owns Blob URLs. */
export function useCoreAvatarImage(
  src: string | null | undefined,
  options: {
    account?: AvatarAccount
    enabled?: boolean
    onNotFound?: () => void
  } = {},
): string | null {
  const enabled = options.enabled ?? true
  const sessionToken = options.account?.sessionToken
  const deviceNumber = options.account?.deviceNumber
  const onNotFoundRef = useRef(options.onNotFound)
  const key = `${src ?? ''}:${sessionToken ?? ''}:${deviceNumber ?? ''}`
  const [loaded, setLoaded] = useState<{ key: string; url: string | null } | null>(null)

  useEffect(() => {
    onNotFoundRef.current = options.onNotFound
  }, [options.onNotFound])

  useEffect(() => {
    if (!enabled || src === null || src === undefined || src.length === 0 || isLocalImage(src)) return

    const controller = new AbortController()
    let imageSource: string | null = null
    const account = options.account
    void callCoreApi<string>('getAvatarImageSource', [avatarImageInput(src)], {
      ...(account === undefined ? {} : { account }),
      signal: controller.signal,
    })
      .then((source) => {
        if (controller.signal.aborted) {
          releaseImageSource(source)
          return
        }
        imageSource = source
        setLoaded({ key, url: source })
      })
      .catch((cause: unknown) => {
        if (controller.signal.aborted) return
        if (cause instanceof ApiError && cause.status === 404) {
          onNotFoundRef.current?.()
        } else {
          console.warn('[avatar] an image could not be loaded through friendshub-core', cause)
        }
        setLoaded({ key, url: null })
      })

    return () => {
      controller.abort()
      if (imageSource !== null) releaseImageSource(imageSource)
    }
  }, [deviceNumber, enabled, key, options.account, sessionToken, src])

  if (!enabled || src === null || src === undefined || src.length === 0) return null
  if (isLocalImage(src)) return src
  return loaded?.key === key ? loaded.url : null
}

function releaseImageSource(source: string): void {
  void callCoreApi<void>('releaseAvatarImageSource', [source]).catch((cause: unknown) => {
    console.warn('[avatar] a browser image source could not be released by friendshub-core', cause)
  })
}

function isLocalImage(src: string): boolean {
  return src.startsWith('blob:') || src.startsWith('data:')
}
