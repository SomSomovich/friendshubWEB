import { Plus, Trash2 } from 'lucide-react'
import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { PollMetadata } from '../../api/polls'
import type { CreatedPoll } from '../../crypto/pollCrypto'
import { Button } from '../ui/Button'
import { CheckboxControl, RadioControl } from '../ui/ChoiceControls'
import { DurationDialog } from '../ui/DurationDialog'
import { Input } from '../ui/Input'
import { Modal } from '../ui/Modal'
import { Textarea } from '../ui/Textarea'
import { uuidV7 } from '../../utils/uuid'
import { describeCause } from '../../utils/errors'
import { isValidPollDraft } from '../../utils/polls'

type DraftOption = { id: string; text: string }
type Settings = {
  pollType: 'regular' | 'quiz'
  allowsMultiple: boolean
  allowsRevoting: boolean
  allowsUserOptions: boolean
  openPeriodSeconds?: number
  correctOptionId: string | null
}

export function CreatePollDialog({
  open,
  onClose,
  onCreate,
}: {
  open: boolean
  onClose: () => void
  onCreate: (metadata: PollMetadata, settings: Settings) => Promise<CreatedPoll>
}) {
  const { t } = useTranslation()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [options, setOptions] = useState<DraftOption[]>(() => [newOption(), newOption()])
  const [pollType, setPollType] = useState<'regular' | 'quiz'>('regular')
  const [allowsMultiple, setAllowsMultiple] = useState(false)
  const [allowsRevoting, setAllowsRevoting] = useState(true)
  const [allowsUserOptions, setAllowsUserOptions] = useState(false)
  const [correctOptionId, setCorrectOptionId] = useState(options[0]?.id ?? null)
  const [openPeriodSeconds, setOpenPeriodSeconds] = useState<number | null>(null)
  const [durationOpen, setDurationOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const closeDuration = useCallback(() => setDurationOpen(false), [])
  const close = useCallback(() => {
    if (busy) return
    setDurationOpen(false)
    onClose()
  }, [busy, onClose])

  if (!open) return null

  const valid = isValidPollDraft({ title, description, options }, pollType, correctOptionId)

  async function submit(): Promise<void> {
    if (!valid || busy) return
    setBusy(true)
    setError(null)
    try {
      await onCreate(
        { title: title.trim(), description: description.trim(), options: options.map((option) => ({ ...option, text: option.text.trim() })) },
        {
          pollType,
          allowsMultiple: pollType === 'quiz' ? false : allowsMultiple,
          allowsRevoting,
          allowsUserOptions,
          ...(openPeriodSeconds === null ? {} : { openPeriodSeconds }),
          correctOptionId: pollType === 'quiz' ? correctOptionId : null,
        },
      )
      const freshOptions = [newOption(), newOption()]
      setTitle('')
      setDescription('')
      setOptions(freshOptions)
      setCorrectOptionId(freshOptions[0]?.id ?? null)
      setPollType('regular')
      setAllowsMultiple(false)
      setAllowsRevoting(true)
      setAllowsUserOptions(false)
      setOpenPeriodSeconds(null)
      onClose()
    } catch (cause) {
      setError(describeCause(cause))
    } finally {
      setBusy(false)
    }
  }

  function changeOption(id: string, text: string): void {
    const nextText = [...text].slice(0, 128).join('')
    setOptions((current) => current.map((option) => option.id === id ? { ...option, text: nextText } : option))
  }

  function removeOption(id: string): void {
    setOptions((current) => {
      if (current.length <= 2) return current
      const next = current.filter((option) => option.id !== id)
      if (correctOptionId === id) setCorrectOptionId(next[0]?.id ?? null)
      return next
    })
  }

  return (
    <>
      <Modal
        open
      onClose={close}
        title={t('polls.create.title')}
        footer={<>
          <Button variant="secondary" disabled={busy} onClick={close}>{t('common.cancel')}</Button>
          <Button loading={busy} disabled={!valid} onClick={() => { void submit() }}>{t('polls.create.submit')}</Button>
        </>}
      >
        <div className="flex flex-col gap-4">
          <Input
            label={t('polls.create.question')}
            value={title}
            maxLength={128}
            onChange={(event) => setTitle([...event.target.value].slice(0, 64).join(''))}
            helper={t('polls.create.characterCount', { count: [...title].length, max: 64 })}
          />
          <Textarea
            label={t('polls.create.description')}
            rows={2}
            value={description}
            onChange={(event) => setDescription([...event.target.value].slice(0, 128).join(''))}
            helper={t('polls.create.characterCount', { count: [...description].length, max: 128 })}
          />

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-xs font-medium text-fg-muted">{t('polls.create.type')}</legend>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-fg">
              <RadioControl name="poll-type" checked={pollType === 'regular'} disabled={busy} onChange={() => setPollType('regular')} />
              {t('polls.create.regular')}
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-fg">
              <RadioControl name="poll-type" checked={pollType === 'quiz'} disabled={busy} onChange={() => setPollType('quiz')} />
              {t('polls.create.quiz')}
            </label>
          </fieldset>

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-xs font-medium text-fg-muted">{t('polls.create.options')}</legend>
            {options.map((option, index) => (
              <div key={option.id} className="flex items-center gap-2">
                {pollType === 'quiz' ? (
                  <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2">
                    <RadioControl name="correct-option" checked={correctOptionId === option.id} disabled={busy} onChange={() => setCorrectOptionId(option.id)} />
                    <Input
                      label={t('polls.create.optionNumber', { number: index + 1 })}
                      hideLabel
                      value={option.text}
                      maxLength={256}
                      placeholder={t('polls.create.optionPlaceholder', { number: index + 1 })}
                      disabled={busy}
                      onChange={(event) => changeOption(option.id, event.target.value)}
                    />
                  </label>
                ) : (
                  <Input
                    label={t('polls.create.optionNumber', { number: index + 1 })}
                    hideLabel
                    value={option.text}
                    maxLength={256}
                    placeholder={t('polls.create.optionPlaceholder', { number: index + 1 })}
                    disabled={busy}
                    onChange={(event) => changeOption(option.id, event.target.value)}
                  />
                )}
                <button type="button" aria-label={t('polls.create.removeOption')} disabled={busy || options.length <= 2}
                  onClick={() => removeOption(option.id)}
                  className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-fg-muted hover:bg-bg-hover hover:text-danger disabled:cursor-not-allowed disabled:opacity-40">
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </div>
            ))}
            <Button variant="secondary" size="sm" disabled={busy || options.length >= 15} onClick={() => setOptions((current) => [...current, newOption()])}>
              <Plus className="size-4" aria-hidden />{t('polls.create.addOption')}
            </Button>
          </fieldset>

          <div className="flex flex-col gap-2 border-t border-border pt-3">
            {pollType === 'regular' ? <Choice label={t('polls.create.multiple')} checked={allowsMultiple} disabled={busy} onChange={setAllowsMultiple} /> : null}
            <Choice label={t('polls.create.revoting')} checked={allowsRevoting} disabled={busy} onChange={setAllowsRevoting} />
            <Choice label={t('polls.create.userOptions')} checked={allowsUserOptions} disabled={busy} onChange={setAllowsUserOptions} />
            <label className="flex cursor-pointer items-center gap-2 text-sm text-fg">
              <CheckboxControl checked={openPeriodSeconds !== null} disabled={busy} onChange={(event) => {
                setOpenPeriodSeconds(event.target.checked ? 3600 : null)
              }} />
              <span>{t('polls.create.endsAutomatically')}</span>
            </label>
            {openPeriodSeconds === null ? null : <Button variant="secondary" size="sm" disabled={busy} onClick={() => setDurationOpen(true)}>
              {t('polls.create.durationValue', { duration: formatDuration(openPeriodSeconds) })}
            </Button>}
          </div>
          {error ? <p role="alert" className="text-xs text-danger">{error}</p> : null}
        </div>
      </Modal>
      <DurationDialog
        open={durationOpen}
        onClose={closeDuration}
        title={t('polls.create.durationTitle')}
        hint={t('polls.create.durationHint')}
        confirmLabel={t('polls.create.saveDuration')}
        minSeconds={60}
        maxSeconds={24 * 60 * 60}
        initialSeconds={openPeriodSeconds ?? 3600}
        loading={busy}
        onChoose={(seconds) => { setOpenPeriodSeconds(seconds); setDurationOpen(false) }}
      />
    </>
  )
}

function Choice({ label, checked, disabled, onChange }: { label: string; checked: boolean; disabled: boolean; onChange: (checked: boolean) => void }) {
  return <label className="flex cursor-pointer items-center gap-2 text-sm text-fg">
    <CheckboxControl checked={checked} disabled={disabled} onChange={(event) => onChange(event.target.checked)} />
    <span>{label}</span>
  </label>
}

function newOption(): DraftOption {
  return { id: uuidV7().replaceAll('-', ''), text: '' }
}

function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`
}
