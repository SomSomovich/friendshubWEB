import { Cookie } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { readPreference, writePreference } from '../../utils/browserStorage'
import { Button } from './Button'

const DISMISSED_KEY = 'cookie-notice-dismissed-v1'

/** A one-time informational notice; dismissal is not treated as consent. */
export function CookieNotice() {
  const { t } = useTranslation()
  const [dismissed, setDismissed] = useState(() => readPreference(DISMISSED_KEY) === 'true')

  if (dismissed) return null

  function dismiss(): void {
    writePreference(DISMISSED_KEY, 'true')
    setDismissed(true)
  }

  return (
    <aside
      role="status"
      className="pointer-events-none fixed inset-x-3 bottom-3 z-40 mx-auto max-w-3xl"
    >
      <div className="pointer-events-auto flex items-center gap-3 rounded-xl border border-border bg-bg-elevated p-3 shadow-lg">
        <Cookie className="size-5 shrink-0 text-accent" aria-hidden />
        <p className="min-w-0 flex-1 text-sm text-pretty text-fg">
          {t('cookies.notice')}
        </p>
        <Button variant="secondary" size="sm" onClick={dismiss}>
          {t('cookies.dismiss')}
        </Button>
      </div>
    </aside>
  )
}
