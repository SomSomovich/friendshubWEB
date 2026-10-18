import { useEffect, useState } from 'react'
import { getGroup } from '../api/groups'
import type { ConversationRecord } from '../storage/db'
import type { Account } from '../types'

export type OwnedGroupOption = { id: string; title: string }
type OwnedGroupState = {
  account: Account
  enabled: boolean
  idsKey: string
  groups: OwnedGroupOption[]
  loading: boolean
}

/** Resolves group ownership from fresh metadata before offering a channel link. */
export function useOwnedGroups(account: Account, conversations: ConversationRecord[], enabled = true) {
  const ids = conversations.filter((entry) => entry.kind === 'group').map((entry) => entry.id)
  const idsKey = ids.join('|')
  const [state, setState] = useState<OwnedGroupState>(() => ({ account, enabled, idsKey, groups: [], loading: enabled }))
  const matchesCurrentRequest = state.account === account && state.enabled === enabled && state.idsKey === idsKey

  if (!matchesCurrentRequest) {
    setState({ account, enabled, idsKey, groups: [], loading: enabled })
  }

  useEffect(() => {
    let cancelled = false
    if (!enabled) return () => { cancelled = true }

    void loadOwnedGroups(account, ids).then((owned) => {
      if (!cancelled) setState((current) => current.account === account && current.enabled && current.idsKey === idsKey ? { ...current, groups: owned } : current)
    }).finally(() => {
      if (!cancelled) setState((current) => current.account === account && current.enabled && current.idsKey === idsKey ? { ...current, loading: false } : current)
    })
    return () => { cancelled = true }
  // idsKey covers group-list membership while avoiding a dependency on every row object.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account, enabled, idsKey])

  return {
    groups: matchesCurrentRequest ? state.groups : [],
    loading: matchesCurrentRequest ? state.loading : enabled,
  }
}

async function loadOwnedGroups(account: Account, ids: string[]): Promise<OwnedGroupOption[]> {
  const owned: OwnedGroupOption[] = []
  // Keep metadata checks bounded when an account belongs to many groups.
  for (let index = 0; index < ids.length; index += 5) {
    const batch = ids.slice(index, index + 5)
    const results = await Promise.all(batch.map(async (id) => {
      try {
        const detail = await getGroup(account, id)
        return detail.ownerAccountId === account.id ? { id, title: detail.title } : null
      } catch {
        // A 404 means this group is not currently available to this account;
        // any other failure also fails closed instead of offering an unverified id.
        return null
      }
    }))
    owned.push(...results.filter((entry): entry is OwnedGroupOption => entry !== null))
  }
  return owned
}
