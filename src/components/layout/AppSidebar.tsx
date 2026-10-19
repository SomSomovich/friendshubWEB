import { Search } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { avatarImageUrl } from '../../api/avatars'
import { useActiveAccount } from '../../hooks/useActiveAccount'
import { ROUTES } from '../../router/paths'
import { Avatar } from '../ui/Avatar'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { ThemeSwitcher } from '../ThemeSwitcher'
import { ChatList } from './ChatList'
import { focusableRows, searchResults, SEARCH_INPUT_ID } from '../../utils/searchDom'
import { HamburgerMenu } from './HamburgerMenu'

/**
 * The account header, the search field and the conversation list.
 *
 * The search query is owned here and handed down: the field sits above the list
 * and filters it in place.
 */
export function AppSidebar() {
  const { t } = useTranslation()
  const account = useActiveAccount()
  const [query, setQuery] = useState('')

  return (
    <div className="flex h-full min-h-0 flex-col bg-bg-elevated md:border-r md:border-border">
      <header className="flex items-center gap-2 border-b border-border p-3">
        <HamburgerMenu />

        {account === null ? null : (
          <Link
            to={ROUTES.profile}
            className="flex min-w-0 flex-1 items-center gap-2 rounded-lg p-1 transition-colors duration-150 hover:bg-bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Avatar name={account.username} src={avatarImageUrl(account.id, account.avatarUrl)} size="sm" />
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-fg">{account.username}</span>
              <span className="block truncate text-xs text-fg-muted">{account.fhNumber}</span>
            </span>
          </Link>
        )}
      </header>

      <div className="relative p-3">
        <Search
          className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-fg-muted"
          aria-hidden
        />
        <input
          id={SEARCH_INPUT_ID}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
          }}
          onKeyDown={(event) => {
            // Down from the field steps into the results, which is the gesture a
            // combobox trained everyone to expect.
            if (event.key !== 'ArrowDown') {
              return
            }
            const results = searchResults()
            if (results === null) {
              return
            }
            const rows = focusableRows(results)
            if (rows.length > 0) {
              event.preventDefault()
              rows[0]?.focus()
            }
          }}
          placeholder={t('chatList.searchPlaceholder')}
          aria-label={t('chatList.searchPlaceholder')}
          title={t('search.hint')}
          className="h-9 w-full rounded-lg border border-border bg-bg pr-3 pl-9 text-sm text-fg placeholder:text-fg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        />
      </div>

      <div className="flex min-h-0 flex-1 flex-col">
        {account === null ? null : <ChatList key={account.id} account={account} query={query} />}
      </div>

      {/* Kept here as well as in Settings: the theme must be reachable before
          the settings screen exists, and both write through the same store. */}
      <footer className="flex flex-wrap items-center gap-2 border-t border-border p-3">
        <LanguageSwitcher />
        <ThemeSwitcher />
      </footer>
    </div>
  )
}
