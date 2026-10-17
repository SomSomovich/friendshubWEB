import { useStore } from 'zustand'
import { requireAccountStore } from '../state/accountRegistry'
import { useCallback } from 'react'
import { getChannel, type ChannelDetail } from '../api/channels'
import { getGroup, type GroupDetail } from '../api/groups'
import { listConversations } from '../api/conversations'
import { ApiError } from '../api/errors'
import type { Account, ConversationKind } from '../types'
import { useAccountResource } from './useAccountResource'

export function useConversationDetails(account: Account, conversationId: string, kind: ConversationKind | null, enabled = true) {
  const version = useStore(requireAccountStore(account.id), (state) => state.conversationVersions[conversationId] ?? 0)
  const load = useCallback(async (current: Account): Promise<GroupDetail | ChannelDetail | null> => {
    if (!enabled) return Promise.resolve(null)
    if (kind !== 'group' && kind !== 'channel') return null
    const [detail, conversations] = await Promise.all([
      kind === 'group' ? getGroup(current, conversationId) : getChannel(current, conversationId),
      listConversations(current),
    ])
    const membership = conversations.find((conversation) => conversation.id === conversationId)
    if (membership === undefined) {
      throw new ApiError({ status: 404, code: 'not_found', message: 'conversation is not in the current account list', details: null })
    }
    // Group/channel metadata endpoints do not include avatar versions. The
    // conversations list is the authoritative source for the current avatar_url.
    return { ...detail, avatarUrl: membership.avatarUrl }
  }, [conversationId, kind, enabled])
  return useAccountResource<GroupDetail | ChannelDetail | null>(
    account,
    load,
    `${conversationId}:${kind}:${enabled}:${version}`,
    { staleWhileRevalidate: false, clearCacheOnNotFound: true },
  )
}
