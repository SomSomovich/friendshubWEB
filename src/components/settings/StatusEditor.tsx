import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getMe, type MeResponse } from '../../api/auth'
import { clearStatus, setStatus } from '../../api/profile'
import { useAccountResource } from '../../hooks/useAccountResource'
import { useActionReporter } from '../../hooks/useActionReporter'
import { useToast } from '../../hooks/useToast'
import type { Account } from '../../types'
import { nowSeconds } from '../../utils/time'
import { Button } from '../ui/Button'
import { DurationDialog } from '../ui/DurationDialog'
import { Input } from '../ui/Input'
import { SettingsCard, SettingsChoice, SettingsRow } from './Section'

/** The custom status, and how long it lasts. */
export type TtlChoice = 'hour' | 'eightHours' | 'week' | 'custom' | 'forever'

const TTL_SECONDS: Record<Exclude<TtlChoice, 'forever'>, number> = {
  hour: 3_600,
  eightHours: 8 * 3_600,
  week: 7 * 24 * 3_600,
  custom: 3_600,
}

/** Longest status text the server accepts. */
const MAX_TEXT = 100
type FormState = {
  text: string
  ttl: TtlChoice
  customTtlSeconds: number
}

const EMPTY_FORM: FormState = { text: '', ttl: 'forever', customTtlSeconds: 3_600 }

type StatusSnapshot = Pick<MeResponse, 'customStatusText' | 'customStatusEmoji' | 'customStatusExpiresAt'>

async function loadStatus(account: Parameters<typeof getMe>[0]): Promise<StatusSnapshot> {
  const me = await getMe(account)
  return {
    customStatusText: me.customStatusText,
    customStatusEmoji: me.customStatusEmoji,
    customStatusExpiresAt: me.customStatusExpiresAt,
  }
}

function formFromStatus(status: StatusSnapshot | null): FormState {
  if (status === null) return EMPTY_FORM
  const remaining = status.customStatusExpiresAt === null
    ? 3_600
    : Math.min(TTL_SECONDS.week, Math.max(60, status.customStatusExpiresAt - nowSeconds()))
  return {
    text: [status.customStatusEmoji, status.customStatusText].filter(Boolean).join(' '),
    ttl: ttlOf(status.customStatusExpiresAt),
    customTtlSeconds: remaining,
  }
}

export function StatusEditor({ account }: { account: Account }) {
  const { t } = useTranslation()
  const toast = useToast()
  const fail = useActionReporter('settings')

  const resource = useAccountResource(account, loadStatus)
  const [draft, setDraft] = useState<{ accountId: string; value: FormState } | null>(null)
  const draftRevisionRef = useRef(0)
  const accountDraft = draft?.accountId === account.id ? draft.value : null
  const form = accountDraft ?? formFromStatus(resource.data)
  const [durationOpen, setDurationOpen] = useState(false)
  const [busy, setBusy] = useState(false)

  function updateDraft(update: (current: FormState) => FormState): void {
    draftRevisionRef.current += 1
    setDraft((current) => ({
      accountId: account.id,
      value: update(current?.accountId === account.id ? current.value : formFromStatus(resource.data)),
    }))
  }

  async function save(): Promise<void> {
    const submittedRevision = draftRevisionRef.current
    setBusy(true)
    try {
      await setStatus(account, {
        text: form.text.trim().length === 0 ? null : form.text.trim(),
        // The editor is a single free-form line. Keeping emoji in this field
        // lets people mix emoji and text without forcing an artificial split.
        emoji: null,
        ttlSeconds: form.ttl === 'forever' ? null : form.ttl === 'custom' ? form.customTtlSeconds : TTL_SECONDS[form.ttl],
      })
      const savedText = form.text.trim() || null
      const savedTtl = form.ttl === 'forever' ? null : form.ttl === 'custom' ? form.customTtlSeconds : TTL_SECONDS[form.ttl]
      resource.replace({
        customStatusText: savedText,
        customStatusEmoji: null,
        customStatusExpiresAt: savedTtl === null ? null : nowSeconds() + savedTtl,
      })
      if (draftRevisionRef.current === submittedRevision) {
        updateDraft((current) => ({ ...current, text: savedText ?? '' }))
      }
      toast.notify({ kind: 'success', message: t('settings.account.statusSaved') })
    } catch (error) {
      fail(error)
    } finally {
      setBusy(false)
    }
  }

  async function reset(): Promise<void> {
    const submittedRevision = draftRevisionRef.current
    setBusy(true)
    try {
      await clearStatus(account)
      resource.replace({ customStatusText: null, customStatusEmoji: null, customStatusExpiresAt: null })
      if (draftRevisionRef.current === submittedRevision) {
        updateDraft(() => EMPTY_FORM)
      }
      toast.notify({ kind: 'success', message: t('settings.account.statusCleared') })
    } catch (error) {
      fail(error)
    } finally {
      setBusy(false)
    }
  }

  const isEmpty = form.text.trim().length === 0

  return (
    <SettingsCard title={t('settings.account.status')} description={t('settings.account.statusHint')}>
      <SettingsRow label={t('settings.account.statusText')} stacked>
        <Input
          label={t('settings.account.statusText')}
          hideLabel
          value={form.text}
          maxLength={MAX_TEXT}
          placeholder={t('settings.account.statusPlaceholder')}
          onChange={(event) => updateDraft((current) => ({ ...current, text: event.target.value }))}
        />
      </SettingsRow>

      <SettingsRow label={t('settings.account.statusTtl')} stacked>
        <SettingsChoice
          label={t('settings.account.statusTtl')}
          value={form.ttl}
          options={[
            { value: 'hour', label: t('mute.hour') },
            { value: 'eightHours', label: t('mute.eightHours') },
            { value: 'week', label: t('mute.week') },
            { value: 'custom', label: t('mute.custom') },
            { value: 'forever', label: t('mute.forever') },
          ]}
          onChange={(ttl) => {
            if (ttl === 'custom') {
              setDurationOpen(true)
              return
            }
            updateDraft((current) => ({ ...current, ttl }))
          }}
        />
        {form.ttl === 'custom' ? (
          <Button
            variant="ghost"
            size="sm"
            className="self-start"
            onClick={() => setDurationOpen(true)}
          >
            {t('settings.account.changeDuration')}
          </Button>
        ) : null}
      </SettingsRow>

      <div className="flex flex-wrap gap-2 border-t border-border pt-3">
        <Button
          loading={busy}
          disabled={isEmpty}
          onClick={() => {
            void save()
          }}
        >
          {t('settings.account.statusSave')}
        </Button>
        <Button
          variant="secondary"
          disabled={busy}
          onClick={() => {
            void reset()
          }}
        >
          {t('settings.account.statusClear')}
        </Button>
      </div>
      <DurationDialog
        open={durationOpen}
        onClose={() => setDurationOpen(false)}
        title={t('settings.account.statusTtl')}
        hint={t('settings.account.statusHint')}
        confirmLabel={t('settings.save')}
        minSeconds={60}
        maxSeconds={7 * 24 * 60 * 60}
          initialSeconds={form.customTtlSeconds}
        onChoose={(seconds) => {
          updateDraft((current) => ({ ...current, ttl: 'custom', customTtlSeconds: seconds }))
          setDurationOpen(false)
        }}
      />
    </SettingsCard>
  )
}

/**
 * Which of the offered durations an existing expiry corresponds to.
 *
 * Keep standard choices recognizable; any other positive expiry is shown as a
 * custom duration so saving it does not silently extend or shorten the status.
 */
function ttlOf(expiresAt: number | null): TtlChoice {
  if (expiresAt === null) {
    return 'forever'
  }
  const remaining = expiresAt - nowSeconds()
  if (remaining <= 0) {
    return 'forever'
  }
  const tolerance = 120
  if (Math.abs(remaining - TTL_SECONDS.hour) <= tolerance) return 'hour'
  if (Math.abs(remaining - TTL_SECONDS.eightHours) <= tolerance) return 'eightHours'
  if (Math.abs(remaining - TTL_SECONDS.week) <= tolerance) return 'week'
  return 'custom'
}
