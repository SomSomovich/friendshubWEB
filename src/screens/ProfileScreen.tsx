import { Pencil } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { avatarImageUrl } from '../api/avatars'
import { getMe, type MeResponse } from '../api/auth'
import { subscribeRestCacheUpdates } from '../api/restCache'
import { getAccountProfile, type ProfileField } from '../api/profile'
import { ScreenHeader } from '../components/layout/ScreenHeader'
import { SettingsCard, SettingsRow } from '../components/settings/Section'
import { Avatar } from '../components/ui/Avatar'
import { AvatarViewer } from '../components/profile/AvatarViewer'
import { Button } from '../components/ui/Button'
import { useActiveAccount } from '../hooks/useActiveAccount'
import { useCopy } from '../hooks/useCopy'
import { ROUTES, settingsPath } from '../router/paths'

/** The signed-in account's own profile, as other people see it. */
export function ProfileScreen() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const copy = useCopy()
  // The hook subscribes to the account revision, so a rename or a new avatar
  // re-renders this screen — and re-reads `/me`, which is where the custom
  // status comes from.
  const account = useActiveAccount()
  const [me, setMe] = useState<{ accountId: string; value: MeResponse } | null>(null)
  const [profileFields, setProfileFields] = useState<{ accountId: string; value: ProfileField[] } | null>(null)
  const [avatarOpen, setAvatarOpen] = useState(false)
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    if (account === null) {
      return
    }
    let cancelled = false
    const unsubscribe = subscribeRestCacheUpdates(account.sessionToken, () => {
      if (!cancelled) setRevision((value) => value + 1)
    })
    void getMe(account)
      .then((loaded) => {
        if (!cancelled) {
          setMe({ accountId: account.id, value: loaded })
        }
      })
      .catch((error: unknown) => {
        console.warn('[profile] the account details could not be read', error)
      })
    void getAccountProfile(account, account.id)
      .then((profile) => {
        if (!cancelled) setProfileFields({ accountId: account.id, value: profile.profileFields })
      })
      .catch((error: unknown) => {
        console.warn('[profile] the public profile fields could not be read', error)
      })
    return () => {
      cancelled = true
      unsubscribe()
    }
  }, [account, revision])

  if (account === null) {
    return null
  }

  const currentMe = me?.accountId === account.id ? me.value : null
  const currentProfileFields = profileFields?.accountId === account.id ? profileFields.value : []
  const status = currentMe?.customStatusText ?? null
  const emoji = currentMe?.customStatusEmoji ?? null

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-bg text-fg">
      <ScreenHeader
        title={t('settings.profile.title')}
        onBack={() => {
          void navigate(ROUTES.app)
        }}
        backMode="always"
      />

      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
          {/* No card title: the screen is already called "Profile", and a second
              one directly under it would be the same word twice. */}
          <section className="flex flex-col gap-3 rounded-xl border border-border bg-bg-elevated p-3">
            <div className="flex items-center gap-4">
              {account.avatarUrl === null ? <Avatar name={account.username} size="xl" label={account.username} /> : (
                <button type="button" aria-label={t('profile.openAvatar', { name: account.username })} onClick={() => setAvatarOpen(true)} className="cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  <Avatar name={account.username} src={avatarImageUrl(account.id, account.avatarUrl)} size="xl" label={account.username} />
                </button>
              )}
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="fh-selectable truncate text-base font-semibold text-fg">{account.username}</span>
                <span className="fh-selectable text-sm text-fg-muted">{account.fhNumber}</span>
                {status === null && emoji === null ? null : (
                  <span className="truncate text-sm text-fg-muted">
                    {emoji} {status}
                  </span>
                )}
              </div>
            </div>

            <AvatarViewer open={avatarOpen} src={account.avatarUrl === null ? null : avatarImageUrl(account.id, account.avatarUrl)} label={account.username} onClose={() => setAvatarOpen(false)} />

            <div className="flex flex-wrap gap-2 border-t border-border pt-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  void navigate(settingsPath('account'))
                }}
              >
                <Pencil className="size-4" aria-hidden />
                {t('settings.profile.edit')}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  // The FH number *is* the shareable handle: there is no deep
                  // link that adds a contact, and inventing one would produce a
                  // link that does nothing when it is opened.
                  void copy(account.fhNumber)
                }}
              >
                {t('settings.profile.share')}
              </Button>
            </div>
          </section>

          {currentProfileFields.length > 0 ? (
            <dl className="flex flex-col gap-2 rounded-xl border border-border bg-bg-elevated p-3">
              {currentProfileFields.map((field, index) => (
                <div key={index} className="flex min-w-0 flex-col gap-0.5">
                  <dt className="text-xs text-fg-muted break-words">{field.label}</dt>
                  <dd className="text-sm text-fg whitespace-pre-wrap break-words">{field.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <SettingsCard title={t('settings.account.fhNumber')} description={t('settings.account.fhNumberHint')}>
            <SettingsRow label={account.fhNumber}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  void copy(account.fhNumber)
                }}
              >
                {t('settings.copy')}
              </Button>
            </SettingsRow>
          </SettingsCard>
        </div>
      </div>
    </div>
  )
}
