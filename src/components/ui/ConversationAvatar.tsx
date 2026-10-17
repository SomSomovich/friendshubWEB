import { useEffect, useRef, useState } from 'react'
import { ApiError } from '../../api/errors'
import { request } from '../../api/client'
import type { Account } from '../../types'
import { Avatar, type AvatarProps } from './Avatar'

type ConversationAvatarProps = Omit<AvatarProps, 'src'> & {
  account: Account
  src: string | null
  onNotFound?: () => void
}

/** Loads a group or channel picture with the active session and gives <img> an object URL. */
export function ConversationAvatar({ account, src, onNotFound, ...avatar }: ConversationAvatarProps) {
  const [loaded, setLoaded] = useState<{ key: string; url: string | null } | null>(null)
  const onNotFoundRef = useRef(onNotFound)
  const key = `${account.id}:${account.deviceNumber}:${src ?? ''}`

  useEffect(() => {
    onNotFoundRef.current = onNotFound
  }, [onNotFound])

  useEffect(() => {
    if (src === null) return
    const controller = new AbortController()
    let objectUrl: string | null = null
    void request<Uint8Array>('GET', src, undefined, {
      account,
      responseType: 'bytes',
      cache: 'no-store',
      signal: controller.signal,
    })
      .then((bytes) => {
        if (controller.signal.aborted) return
        const blob = new Blob([new Uint8Array(bytes).buffer as ArrayBuffer], { type: 'image/webp' })
        objectUrl = URL.createObjectURL(blob)
        setLoaded({ key, url: objectUrl })
      })
      .catch((cause: unknown) => {
        if (controller.signal.aborted) return
        if (cause instanceof ApiError && cause.status === 404) {
          onNotFoundRef.current?.()
        } else {
          console.warn('[avatar] a conversation picture could not be loaded', cause)
        }
        setLoaded({ key, url: null })
      })

    return () => {
      controller.abort()
      if (objectUrl !== null) URL.revokeObjectURL(objectUrl)
    }
  }, [account, key, src])

  const imageUrl = loaded?.key === key ? loaded.url : null
  return <Avatar {...avatar} src={imageUrl} />
}
