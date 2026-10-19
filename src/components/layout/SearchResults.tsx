import type { ParseKeys } from 'i18next'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { avatarImageUrl, resolveAvatarUrl } from '../../api/avatars'
import { subscribeChannel } from '../../api/channels'
import { joinGroup } from '../../api/groups'
import type { SearchEntityType, SearchResult } from '../../api/search'
import { useActionReporter } from '../../hooks/useActionReporter'
import { useGlobalSearch } from '../../hooks/useGlobalSearch'
import { botPath, chatPath } from '../../router/paths'
import { focusableRows, searchInput, SEARCH_RESULTS_ID } from '../../utils/searchDom'
import { requireAccountStore } from '../../state/accountRegistry'
import { useUiStore } from '../../state/uiStore'
import type { Account } from '../../types'
import { Avatar } from '../ui/Avatar'
import { ConversationAvatar } from '../ui/ConversationAvatar'
import { PanelSkeleton } from '../settings/PanelSkeleton'

export type SearchResultsProps = {
  account: Account
  /** The raw text in the field, `@` and all. */
  query: string
  /** The conversations already on screen above these, so they are not repeated. */
  knownConversationIds: Set<string>
}

/** The order the sections read in: people first, then the places to talk. */
const SECTIONS: ReadonlyArray<{ type: SearchEntityType; labelKey: ParseKeys }> = [
  { type: 'account', labelKey: 'search.sections.accounts' },
  { type: 'group', labelKey: 'search.sections.groups' },
  { type: 'channel', labelKey: 'search.sections.channels' },
  { type: 'bot', labelKey: 'search.sections.bots' },
]

/**
 * What the server knows about a query, under the conversations that already
 * matched it locally.
 *
 * Results the account is already part of are hidden: the row for that
 * conversation is directly above, and a second entry for the same group would be
 * a worse version of the same link.
 */
export function SearchResults({ account, query, knownConversationIds }: SearchResultsProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const fail = useActionReporter('search')
  const openProfile = useUiStore((state) => state.openProfile)
  const { results, searching, needle } = useGlobalSearch(account, query)
  const searchKey = JSON.stringify([account.id, needle])
  const [inaccessibleState, setInaccessibleState] = useState(() => ({ key: searchKey, ids: new Set<string>() }))
  if (inaccessibleState.key !== searchKey) {
    setInaccessibleState({ key: searchKey, ids: new Set() })
  }
  const inaccessibleIds = inaccessibleState.key === searchKey ? inaccessibleState.ids : new Set<string>()

  /** Opens a group or channel, joining it first when this account is not in it. */
  async function openConversation(entityId: string, kind: 'group' | 'channel'): Promise<void> {
    try {
      const store = requireAccountStore(account.id)
      if (!store.getState().conversations.some((entry) => entry.id === entityId)) {
        // Both calls are idempotent, so a stale list that says "not a member"
        // costs a redundant request rather than an error.
        if (kind === 'group') {
          await joinGroup(account, entityId)
        } else {
          await subscribeChannel(account, entityId)
        }
        await store.getState().actions.loadConversations()
      }
      void navigate(chatPath(entityId))
    } catch (error) {
      fail(error)
    }
  }

  function choose(result: SearchResult): void {
    switch (result.entityType) {
      case 'account':
        openProfile(result.entityId)
        return
      case 'group':
        void openConversation(result.entityId, 'group')
        return
      case 'channel':
        void openConversation(result.entityId, 'channel')
        return
      default:
        // A bot is not an account and has no conversation, so it opens a thread
        // of its own rather than a chat.
        void navigate(botPath(result.entityId))
    }
  }

  if (needle.length === 0) {
    return null
  }
  if (searching) {
    return (
      <PanelSkeleton rows={2} />
    )
  }

  const shown = results.filter((result) => !knownConversationIds.has(result.entityId) && !inaccessibleIds.has(result.entityId))
  if (shown.length === 0) {
    return (
      <p className="px-3 py-4 text-center text-xs text-fg-muted">
        {t('search.nothing', { query: needle })}
      </p>
    )
  }

  /**
   * Arrow keys move between the rows, Escape leaves the list.
   *
   * Nothing is trapped: the rows are buttons, so Enter and Space already do the
   * obvious thing, and Tab still moves on to whatever is next on the page.
   */
  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>): void {
    const rows = focusableRows(event.currentTarget)
    if (rows.length === 0) {
      return
    }

    const current = rows.findIndex((row) => row === document.activeElement)
    if (event.key === 'Escape') {
      // Back to the field, which is where the typing happens.
      searchInput()?.focus()
      return
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      const next = current < 0 ? 0 : (current + step + rows.length) % rows.length
      rows[next]?.focus()
      return
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      rows[event.key === 'Home' ? 0 : rows.length - 1]?.focus()
    }
  }

  return (
    <div id={SEARCH_RESULTS_ID} onKeyDown={onKeyDown} className="flex flex-col gap-3 px-1 py-2">
      {SECTIONS.map((section) => {
        const entries = shown.filter((result) => result.entityType === section.type)
        if (entries.length === 0) {
          return null
        }

        return (
          <section key={section.type} className="flex flex-col gap-1">
            <h3 className="px-2 text-[11px] font-semibold tracking-wide text-fg-muted uppercase">
              {t(section.labelKey)}
            </h3>
            <ul>
              {entries.map((result) => (
                <li key={result.entityId}>
                  <ResultRow
                    account={account}
                    result={result}
                    onAvatarNotFound={() => setInaccessibleState((current) => ({
                      key: searchKey,
                      ids: new Set(current.key === searchKey ? current.ids : []).add(result.entityId),
                    }))}
                    onChoose={() => {
                      choose(result)
                    }}
                  />
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

function ResultRow({ account, result, onChoose, onAvatarNotFound }: { account: Account; result: SearchResult; onChoose: () => void; onAvatarNotFound: () => void }) {
  const { t } = useTranslation()

  return (
    <button
      type="button"
      onClick={onChoose}
      className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors duration-150 hover:bg-bg-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
    >
      {result.entityType === 'group' || result.entityType === 'channel' ? (
        <ConversationAvatar account={account} name={result.displayName} src={avatarSource(result)} size="md" onNotFound={onAvatarNotFound} />
      ) : (
        <Avatar name={result.displayName} src={avatarSource(result)} size="md" />
      )}

      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm text-fg">{result.displayName}</span>
        <span className="truncate text-xs text-fg-muted">
          {result.identifier ?? t('search.noIdentifier')}
        </span>
      </span>

      {result.entityType === 'bot' ? (
        <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[10px] text-fg-muted">
          {t('search.sections.bots')}
        </span>
      ) : null}
    </button>
  )
}

/**
 * Where a result's picture lives, or `null` when it has none.
 *
 * The distinction matters: an `<img>` pointed at an account that has no avatar
 * costs a 404 and a flash of nothing, and the search result already says whether
 * a group or channel has one.
 */
function avatarSource(result: SearchResult): string | null {
  if (result.entityType === 'account') {
    return avatarImageUrl(result.entityId, result.avatarUrl)
  }
  if (result.entityType === 'bot' || result.avatarUrl === null) {
    return null
  }
  return resolveAvatarUrl(result.avatarUrl)
}
