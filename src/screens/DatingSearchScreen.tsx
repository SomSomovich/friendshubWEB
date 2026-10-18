import { Search, UserRound } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import {
  getDiscoverProfile,
  getDiscoverProfileDetails,
  listDiscoverProfiles,
  saveDiscoverProfile,
  type DiscoverCard,
  type DiscoverCursor,
  type DiscoverFilters,
  type DiscoverGender,
  type DiscoverGenderFilter,
  type DiscoverLookingFor,
  type DiscoverProfile,
  type DiscoverProfileDetails,
  type DiscoverProfileInput,
} from '../api/discover'
import { resolveAvatarUrl } from '../api/avatars'
import { ScreenHeader } from '../components/layout/ScreenHeader'
import { PanelError } from '../components/settings/PanelError'
import { PanelSkeleton } from '../components/settings/PanelSkeleton'
import { SettingsCard } from '../components/settings/Section'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { CheckboxControl } from '../components/ui/ChoiceControls'
import { EmptyState } from '../components/ui/EmptyState'
import { Input } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'
import { Textarea } from '../components/ui/Textarea'
import { useAccountResource } from '../hooks/useAccountResource'
import { useActiveAccount } from '../hooks/useActiveAccount'
import { ROUTES } from '../router/paths'
import type { Account } from '../types'
import { describeCause } from '../utils/errors'

const PAGE_SIZE = 20

export function DatingSearchScreen() {
  const account = useActiveAccount()
  return account === null ? null : <DatingSearchForAccount key={account.id} account={account} />
}

function DatingSearchForAccount({ account }: { account: Account }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const loadProfile = useCallback((current: Account) => getDiscoverProfile(current), [])
  const profile = useAccountResource(account, loadProfile, 'dating-profile', { staleWhileRevalidate: false })
  const [editing, setEditing] = useState(false)

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-bg text-fg">
      <ScreenHeader title={t('dating.title')} onBack={() => { void navigate(ROUTES.app) }} backMode="always" />
      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
          {profile.data !== null ? (
            <>
              <ProfileSummary profile={profile.data} onEdit={() => setEditing(true)} />
              {editing ? (
                <ProfileEditor
                  key={`${account.id}:${profile.data.updatedAt}`}
                  account={account}
                  initial={profile.data}
                  onSaved={(saved) => {
                    profile.replace(saved)
                    setEditing(false)
                  }}
                  onCancel={() => setEditing(false)}
                />
              ) : null}
              <DiscoverDirectory key={`${account.id}:directory`} account={account} />
            </>
          ) : profile.notFound ? (
            <>
              <p className="text-sm text-fg-muted">{t('dating.createHint')}</p>
              <ProfileEditor account={account} onSaved={profile.replace} />
            </>
          ) : profile.error !== null ? (
            <PanelError message={profile.error} onRetry={profile.reload} />
          ) : (
            <PanelSkeleton rows={5} />
          )}
        </div>
      </div>
    </div>
  )
}

type ProfileDraft = {
  displayName: string
  city: string
  birthYear: string
  gender: DiscoverGender
  lookingFor: DiscoverLookingFor
  bio: string
  interests: string
  isListed: boolean
}

function draftFromProfile(profile?: DiscoverProfile): ProfileDraft {
  return profile === undefined ? {
    displayName: '',
    city: '',
    birthYear: String(new Date().getUTCFullYear() - 25),
    gender: 'unspecified',
    lookingFor: 'friendship',
    bio: '',
    interests: '',
    isListed: true,
  } : {
    displayName: profile.displayName,
    city: profile.city,
    birthYear: String(profile.birthYear),
    gender: profile.gender,
    lookingFor: profile.lookingFor,
    bio: profile.bio ?? '',
    interests: profile.interests.join(', '),
    isListed: profile.isListed,
  }
}

function ProfileEditor({
  account,
  initial,
  onSaved,
  onCancel,
}: {
  account: Account
  initial?: DiscoverProfile
  onSaved: (profile: DiscoverProfile) => void
  onCancel?: () => void
}) {
  const { t } = useTranslation()
  const [draft, setDraft] = useState(() => draftFromProfile(initial))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inFlight = useRef(false)
  const maxBirthYear = new Date().getUTCFullYear() - 18

  async function submit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()
    if (inFlight.current) return
    const validation = validateProfileDraft(draft, maxBirthYear)
    if (validation.error !== null || validation.value === null) {
      setError(validation.error === 'birthYear'
        ? t('dating.errors.birthYear', { year: maxBirthYear })
        : validation.error === null
          ? t('dating.errors.profile')
          : t(`dating.errors.${validation.error}`))
      return
    }
    inFlight.current = true
    setBusy(true)
    setError(null)
    try {
      const saved = await saveDiscoverProfile(account, validation.value)
      onSaved(saved)
    } catch (cause) {
      setError(describeCause(cause))
    } finally {
      inFlight.current = false
      setBusy(false)
    }
  }

  return (
    <SettingsCard title={initial === undefined ? t('dating.createTitle') : t('dating.editTitle')} description={t('dating.profileHint')}>
      <form className="flex flex-col gap-3" onSubmit={(event) => { void submit(event) }}>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input label={t('dating.displayName')} value={draft.displayName} maxLength={128} required disabled={busy}
            autoComplete="name" onChange={(event) => setDraft({ ...draft, displayName: event.target.value })} />
          <Input label={t('dating.city')} value={draft.city} maxLength={128} required disabled={busy}
            autoComplete="address-level2" onChange={(event) => setDraft({ ...draft, city: event.target.value })} />
          <Input label={t('dating.birthYear')} type="number" value={draft.birthYear} min={1900} max={maxBirthYear}
            step={1} required disabled={busy} onChange={(event) => setDraft({ ...draft, birthYear: event.target.value })} />
          <SelectField label={t('dating.gender.label')} value={draft.gender} disabled={busy}
            onChange={(value) => setDraft({ ...draft, gender: value as DiscoverGender })}>
            <option value="unspecified">{t('dating.gender.unspecified')}</option>
            <option value="female">{t('dating.gender.female')}</option>
            <option value="male">{t('dating.gender.male')}</option>
            <option value="other">{t('dating.gender.other')}</option>
          </SelectField>
          <SelectField label={t('dating.lookingFor.label')} value={draft.lookingFor} disabled={busy}
            onChange={(value) => setDraft({ ...draft, lookingFor: value as DiscoverLookingFor })}>
            <option value="friendship">{t('dating.lookingFor.friendship')}</option>
            <option value="relationship">{t('dating.lookingFor.relationship')}</option>
            <option value="chat">{t('dating.lookingFor.chat')}</option>
            <option value="all">{t('dating.lookingFor.all')}</option>
          </SelectField>
        </div>
        <Textarea label={t('dating.bio')} value={draft.bio} maxLength={1000} rows={4} disabled={busy}
          helper={t('dating.bioHint')} onChange={(event) => setDraft({ ...draft, bio: event.target.value })} />
        <Input label={t('dating.interests')} value={draft.interests} maxLength={658} disabled={busy}
          helper={t('dating.interestsHint')} onChange={(event) => setDraft({ ...draft, interests: event.target.value })} />
        <label className="flex cursor-pointer items-center gap-2 text-sm text-fg">
          <CheckboxControl checked={draft.isListed} disabled={busy}
            onChange={(event) => setDraft({ ...draft, isListed: event.target.checked })} />
          <span>{t('dating.listed')}</span>
        </label>
        {error === null ? null : <p role="alert" className="text-sm text-danger">{error}</p>}
        <div className="flex flex-wrap gap-2">
          <Button type="submit" loading={busy}>{initial === undefined ? t('dating.createAction') : t('dating.save')}</Button>
          {onCancel === undefined ? null : <Button variant="secondary" disabled={busy} onClick={onCancel}>{t('common.cancel')}</Button>}
        </div>
      </form>
    </SettingsCard>
  )
}

function validateProfileDraft(
  draft: ProfileDraft,
  maxBirthYear: number,
): { value: DiscoverProfileInput | null; error: 'displayName' | 'city' | 'birthYear' | 'bio' | 'interests' | 'duplicateInterest' | null } {
  const displayName = draft.displayName.trim()
  const city = draft.city.trim()
  if (characterLength(displayName) < 1 || characterLength(displayName) > 64) return { value: null, error: 'displayName' }
  if (characterLength(city) < 1 || characterLength(city) > 64) return { value: null, error: 'city' }
  const birthYear = Number(draft.birthYear)
  if (!Number.isInteger(birthYear) || birthYear < 1900 || birthYear > maxBirthYear) {
    return { value: null, error: 'birthYear' }
  }
  const bio = draft.bio.trim()
  if (characterLength(bio) > 500) return { value: null, error: 'bio' }
  const interests = splitTags(draft.interests)
  if (interests.length > 10 || interests.some((interest) => characterLength(interest) < 1 || characterLength(interest) > 32)) {
    return { value: null, error: 'interests' }
  }
  if (new Set(interests.map((interest) => interest.toLowerCase())).size !== interests.length) {
    return { value: null, error: 'duplicateInterest' }
  }
  return {
    value: {
      displayName,
      city,
      birthYear,
      gender: draft.gender,
      lookingFor: draft.lookingFor,
      bio: bio || null,
      interests,
      isListed: draft.isListed,
    },
    error: null,
  }
}

function ProfileSummary({ profile, onEdit }: { profile: DiscoverProfile; onEdit: () => void }) {
  const { t } = useTranslation()
  return (
    <SettingsCard title={t('dating.myProfile')} description={t(profile.isListed ? 'dating.profileListed' : 'dating.profileHidden')}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{profile.displayName}</p>
          <p className="text-xs text-fg-muted">{profile.city} · {new Date().getUTCFullYear() - profile.birthYear}</p>
        </div>
        <Button variant="secondary" size="sm" onClick={onEdit}>{t('dating.editAction')}</Button>
      </div>
    </SettingsCard>
  )
}

type FilterDraft = {
  city: string
  gender: '' | DiscoverGenderFilter
  lookingFor: '' | DiscoverLookingFor
  minAge: string
  maxAge: string
  interests: string
  query: string
}

function DiscoverDirectory({ account }: { account: Account }) {
  const { t } = useTranslation()
  const [results, setResults] = useState<DiscoverCard[] | null>(null)
  const [appliedFilters, setAppliedFilters] = useState<DiscoverFilters | null>(null)
  const [nextCursor, setNextCursor] = useState<DiscoverCursor | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const requestActive = useRef(false)
  const [details, setDetails] = useState<DetailState | null>(null)
  const detailController = useRef<AbortController | null>(null)

  useEffect(() => () => detailController.current?.abort(), [])

  async function search(filters: DiscoverFilters): Promise<void> {
    if (requestActive.current) return
    requestActive.current = true
    setBusy(true)
    setResults(null)
    setAppliedFilters(filters)
    setNextCursor(null)
    setError(null)
    try {
      const page = await listDiscoverProfiles(account, filters, undefined, PAGE_SIZE)
      setResults(page)
      setNextCursor(cursorAfter(page))
    } catch (cause) {
      setError(describeCause(cause))
    } finally {
      requestActive.current = false
      setBusy(false)
    }
  }

  async function loadMore(): Promise<void> {
    if (requestActive.current || nextCursor === null || appliedFilters === null) return
    requestActive.current = true
    setBusy(true)
    setError(null)
    try {
      const page = await listDiscoverProfiles(account, appliedFilters, nextCursor, PAGE_SIZE)
      setResults((current) => [...(current ?? []), ...page])
      setNextCursor(cursorAfter(page))
    } catch (cause) {
      setError(describeCause(cause))
    } finally {
      requestActive.current = false
      setBusy(false)
    }
  }

  async function openDetails(accountId: string): Promise<void> {
    detailController.current?.abort()
    const controller = new AbortController()
    detailController.current = controller
    setDetails({ status: 'loading', accountId })
    try {
      const profile = await getDiscoverProfileDetails(account, accountId, controller.signal)
      if (!controller.signal.aborted) setDetails({ status: 'loaded', profile })
    } catch (cause) {
      if (!controller.signal.aborted) setDetails({ status: 'error', accountId, message: describeCause(cause) })
    }
  }

  function closeDetails(): void {
    detailController.current?.abort()
    detailController.current = null
    setDetails(null)
  }

  const detailTitle = details?.status === 'loaded' ? details.profile.displayName : t('dating.details')

  return (
    <>
      <FilterForm disabled={busy} onSearch={(filters) => { void search(filters) }} />
      {error === null ? null : <PanelError message={error} onRetry={() => {
        if (appliedFilters !== null) void search(appliedFilters)
      }} />}
      {results === null ? (
        error !== null ? null : appliedFilters === null ? <EmptyState icon={Search} title={t('dating.searchHint')} /> : <PanelSkeleton rows={4} />
      ) : results.length === 0 ? (
        <EmptyState icon={UserRound} title={t('dating.noResults')} />
      ) : (
        <ul className="flex flex-col gap-2">
          {results.map((entry) => (
            <li key={entry.accountId} className="flex items-center gap-3 rounded-xl border border-border bg-bg-elevated p-3">
              <Avatar name={entry.displayName} size="md" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{entry.displayName}, {entry.age}</p>
                <p className="truncate text-xs text-fg-muted">{entry.city} · {t(`dating.gender.${entry.gender}`)}</p>
                <p className="truncate text-xs text-fg-muted">{t(`dating.lookingFor.${entry.lookingFor}`)}</p>
                {entry.interests.length === 0 ? null : <p className="mt-1 line-clamp-1 text-xs text-fg-muted">{entry.interests.join(' · ')}</p>}
              </div>
              <Button variant="secondary" size="sm" disabled={busy} onClick={() => { void openDetails(entry.accountId) }}>
                {t('dating.openProfile')}
              </Button>
            </li>
          ))}
        </ul>
      )}
      {nextCursor === null || results === null || results.length === 0 ? null : (
        <div className="flex justify-center">
          <Button variant="secondary" loading={busy} onClick={() => { void loadMore() }}>{t('dating.loadMore')}</Button>
        </div>
      )}
      <Modal open={details !== null} onClose={closeDetails} title={detailTitle}>
        {details?.status === 'loading' ? <PanelSkeleton rows={4} />
          : details?.status === 'error' ? <PanelError message={details.message} onRetry={() => { void openDetails(details.accountId) }} />
            : details?.status === 'loaded' ? <ProfileDetails profile={details.profile} /> : null}
      </Modal>
    </>
  )
}

type DetailState =
  | { status: 'loading'; accountId: string }
  | { status: 'error'; accountId: string; message: string }
  | { status: 'loaded'; profile: DiscoverProfileDetails }

function cursorAfter(page: DiscoverCard[]): DiscoverCursor | null {
  if (page.length !== PAGE_SIZE) return null
  const last = page.at(-1)
  return last === undefined ? null : { before: last.updatedAt, beforeAccountId: last.accountId }
}

function ProfileDetails({ profile }: { profile: DiscoverProfileDetails }) {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Avatar name={profile.displayName} src={resolveAvatarUrl(profile.avatarUrl)} size="xl" />
        <div className="min-w-0">
          <p className="text-lg font-semibold">{profile.displayName}, {profile.age}</p>
          <p className="text-sm text-fg-muted">{profile.city}</p>
          <p className="text-xs text-fg-muted">{t('dating.fhNumber', { number: profile.fhNumber })}</p>
        </div>
      </div>
      <p className="text-sm">{t(`dating.gender.${profile.gender}`)} · {t(`dating.lookingFor.${profile.lookingFor}`)}</p>
      {profile.bio === null ? null : <p className="whitespace-pre-wrap break-words text-sm text-fg-muted">{profile.bio}</p>}
      {profile.interests.length === 0 ? null : (
        <div className="flex flex-wrap gap-2">
          {profile.interests.map((interest) => <span key={interest} className="rounded-full bg-bg-hover px-2.5 py-1 text-xs">{interest}</span>)}
        </div>
      )}
    </div>
  )
}

function FilterForm({ disabled, onSearch }: { disabled: boolean; onSearch: (filters: DiscoverFilters) => void }) {
  const { t } = useTranslation()
  const [draft, setDraft] = useState<FilterDraft>({
    city: '', gender: '', lookingFor: '', minAge: '', maxAge: '', interests: '', query: '',
  })
  const [error, setError] = useState<string | null>(null)

  function submit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    const minAge = parseOptionalAge(draft.minAge)
    const maxAge = parseOptionalAge(draft.maxAge)
    if (minAge === 'invalid' || maxAge === 'invalid') {
      setError(t('dating.errors.age'))
      return
    }
    if (typeof minAge === 'number' && typeof maxAge === 'number' && minAge > maxAge) {
      setError(t('dating.errors.ageOrder'))
      return
    }
    const query = draft.query.trim()
    if (query.length > 0 && (characterLength(query) < 3 || characterLength(query) > 64)) {
      setError(t('dating.errors.query'))
      return
    }
    if (characterLength(draft.city.trim()) > 64) {
      setError(t('dating.errors.city'))
      return
    }
    const interests = uniqueTags(draft.interests)
    if (interests.length > 10 || interests.some((interest) => characterLength(interest) > 32)) {
      setError(t('dating.errors.filterInterests'))
      return
    }
    setError(null)
    onSearch({
      ...(draft.city.trim().length === 0 ? {} : { city: draft.city.trim() }),
      ...(draft.gender === '' ? {} : { gender: draft.gender }),
      ...(draft.lookingFor === '' ? {} : { lookingFor: draft.lookingFor }),
      ...(typeof minAge === 'number' ? { minAge } : {}),
      ...(typeof maxAge === 'number' ? { maxAge } : {}),
      ...(interests.length === 0 ? {} : { interests }),
      ...(query.length === 0 ? {} : { query }),
    })
  }

  return (
    <SettingsCard title={t('dating.filtersTitle')} description={t('dating.filtersHint')}>
      <form className="flex flex-col gap-3" onSubmit={submit}>
        <Input label={t('dating.filterQuery')} value={draft.query} maxLength={128} disabled={disabled}
          placeholder={t('dating.filterQueryHint')} onChange={(event) => setDraft({ ...draft, query: event.target.value })} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Input label={t('dating.filterCity')} value={draft.city} maxLength={128} disabled={disabled}
            onChange={(event) => setDraft({ ...draft, city: event.target.value })} />
          <SelectField label={t('dating.gender.label')} value={draft.gender} disabled={disabled}
            onChange={(value) => setDraft({ ...draft, gender: value as FilterDraft['gender'] })}>
            <option value="">{t('dating.any')}</option>
            <option value="female">{t('dating.gender.female')}</option>
            <option value="male">{t('dating.gender.male')}</option>
            <option value="other">{t('dating.gender.other')}</option>
          </SelectField>
          <SelectField label={t('dating.lookingFor.label')} value={draft.lookingFor} disabled={disabled}
            onChange={(value) => setDraft({ ...draft, lookingFor: value as FilterDraft['lookingFor'] })}>
            <option value="">{t('dating.any')}</option>
            <option value="friendship">{t('dating.lookingFor.friendship')}</option>
            <option value="relationship">{t('dating.lookingFor.relationship')}</option>
            <option value="chat">{t('dating.lookingFor.chat')}</option>
            <option value="all">{t('dating.lookingFor.all')}</option>
          </SelectField>
          <div className="grid grid-cols-2 gap-2">
            <Input label={t('dating.minAge')} type="number" min={0} step={1} value={draft.minAge} disabled={disabled}
              onChange={(event) => setDraft({ ...draft, minAge: event.target.value })} />
            <Input label={t('dating.maxAge')} type="number" min={0} step={1} value={draft.maxAge} disabled={disabled}
              onChange={(event) => setDraft({ ...draft, maxAge: event.target.value })} />
          </div>
        </div>
        <Input label={t('dating.filterInterests')} value={draft.interests} maxLength={658} disabled={disabled}
          helper={t('dating.interestsHint')} onChange={(event) => setDraft({ ...draft, interests: event.target.value })} />
        {error === null ? null : <p role="alert" className="text-sm text-danger">{error}</p>}
        <div className="flex flex-wrap gap-2">
          <Button type="submit" loading={disabled}>{t('dating.search')}</Button>
          <Button variant="secondary" disabled={disabled} onClick={() => {
            setDraft({ city: '', gender: '', lookingFor: '', minAge: '', maxAge: '', interests: '', query: '' })
            setError(null)
            onSearch({})
          }}>{t('dating.clearFilters')}</Button>
        </div>
      </form>
    </SettingsCard>
  )
}

function SelectField({
  label,
  value,
  disabled,
  onChange,
  children,
}: {
  label: string
  value: string
  disabled: boolean
  onChange: (value: string) => void
  children: ReactNode
}) {
  return (
    <label className="flex w-full flex-col gap-1.5 text-xs font-medium text-fg-muted">
      {label}
      <select value={value} disabled={disabled} onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full rounded-lg border border-border bg-bg-elevated px-3 text-sm text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50">
        {children}
      </select>
    </label>
  )
}

function splitTags(value: string): string[] {
  return value.split(',').map((part) => part.trim()).filter((part) => part.length > 0)
}

function characterLength(value: string): number {
  return Array.from(value).length
}

function uniqueTags(value: string): string[] {
  const seen = new Set<string>()
  return splitTags(value).filter((tag) => {
    const normalized = tag.toLowerCase()
    if (seen.has(normalized)) return false
    seen.add(normalized)
    return true
  })
}

function parseOptionalAge(value: string): number | null | 'invalid' {
  if (value.trim().length === 0) return null
  const age = Number(value)
  return Number.isInteger(age) && age >= 0 ? age : 'invalid'
}
