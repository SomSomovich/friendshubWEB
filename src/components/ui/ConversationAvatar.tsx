import { useCoreAvatarImage } from '../../hooks/useCoreAvatarImage'
import type { Account } from '../../types'
import { Avatar, type AvatarProps } from './Avatar'

type ConversationAvatarProps = Omit<AvatarProps, 'src'> & {
  account: Account
  src: string | null
  onNotFound?: () => void
}

/** Loads a group or channel picture with the active session. */
export function ConversationAvatar({ account, src, onNotFound, ...avatar }: ConversationAvatarProps) {
  const imageUrl = useCoreAvatarImage(src, { account, onNotFound })
  return <Avatar {...avatar} src={imageUrl} />
}
