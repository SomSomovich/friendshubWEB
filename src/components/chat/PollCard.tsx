import { Check, CircleCheck, Plus, Trash2 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { PollView } from '../../hooks/useConversationPolls'
import { describeCause } from '../../utils/errors'
import { nowSeconds } from '../../utils/time'
import { isPollClosed, visiblePollExtraOptions } from '../../utils/polls'
import { Button } from '../ui/Button'
import { CheckboxControl, RadioControl } from '../ui/ChoiceControls'
import { ConfirmDialog } from '../ui/ConfirmDialog'
import { Input } from '../ui/Input'

type PollActions = {
  onVote: (pollId: string, optionIds: string[]) => Promise<void>
  onProposeOption: (pollId: string, text: string) => Promise<void>
  onRemoveOption: (pollId: string, optionId: string) => Promise<void>
  onStop: (pollId: string) => Promise<void>
  onRemove: (pollId: string) => Promise<void>
}

export function PollCard({ view, selfAccountId, actions }: { view: PollView; selfAccountId: string; actions: PollActions }) {
  const { t } = useTranslation()
  const { item, metadata } = view
  const [proposal, setProposal] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [currentTime, setCurrentTime] = useState(nowSeconds())
  const countById = useMemo(() => new Map(item.counts.map((count) => [count.optionId, count.count])), [item.counts])
  const closed = isPollClosed(item, currentTime)
  const ownPoll = item.creatorAccountId === selfAccountId
  const canVote = !closed && (item.myVotes.length === 0 || item.allowsRevoting)
  const options = [
    ...(metadata?.options ?? []).map((option) => ({ id: option.id, text: option.text, userProposed: false })),
    ...visiblePollExtraOptions(item.extraOptions ?? [], ownPoll).map((option) => ({ id: option.optionId, text: view.extraTexts[option.optionId] ?? null, userProposed: true })),
  ].filter((option) => countById.has(option.id))
  const votesKey = item.myVotes.join('\u0000')
  const [draftSelection, setDraftSelection] = useState<{ pollId: string; votesKey: string; selected: string[] } | null>(null)
  const selected = (draftSelection?.pollId === item.id && draftSelection.votesKey === votesKey
    ? draftSelection.selected
    : item.myVotes).filter((id) => countById.has(id))

  useEffect(() => {
    if (item.closedAt !== null || item.closesAt === null || item.closesAt <= currentTime) return
    const delay = Math.min((item.closesAt - currentTime) * 1000, 2_147_000_000)
    const timeout = window.setTimeout(() => setCurrentTime(nowSeconds()), delay)
    return () => window.clearTimeout(timeout)
  }, [currentTime, item.closedAt, item.closesAt])

  function setSelected(next: string[]): void {
    setDraftSelection({ pollId: item.id, votesKey, selected: next })
  }

  function toggle(optionId: string): void {
    if (item.allowsMultiple) {
      setSelected(selected.includes(optionId) ? selected.filter((id) => id !== optionId) : [...selected, optionId])
    } else {
      setSelected([optionId])
    }
  }

  async function run(action: () => Promise<void>): Promise<void> {
    setBusy(true)
    setError(null)
    try { await action() } catch (cause) { setError(describeCause(cause)) }
    finally { setBusy(false) }
  }

  const showResults = closed || item.myVotes.length > 0

  return <article className="rounded-xl border border-border bg-bg-elevated p-3 shadow-sm">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-semibold tracking-wide text-accent uppercase">
            {t(item.pollType === 'quiz' ? 'polls.card.quiz' : 'polls.card.poll')}
          </span>
          {closed ? <span className="rounded-full bg-bg-hover px-2 py-0.5 text-[10px] text-fg-muted">{t('polls.card.closed')}</span> : null}
        </div>
        <h3 className="mt-1 whitespace-pre-wrap text-sm font-semibold text-fg">{metadata?.title ?? t('polls.card.unavailable')}</h3>
        {metadata?.description ? <p className="mt-1 whitespace-pre-wrap text-xs text-fg-muted">{metadata.description}</p> : null}
      </div>
      {ownPoll ? <div className="flex shrink-0 items-center gap-1">
        {!closed ? <Button variant="ghost" size="sm" disabled={busy} onClick={() => { void run(() => actions.onStop(item.id)) }}>
          <CircleCheck className="size-4" aria-hidden />{t('polls.card.stop')}
        </Button> : null}
        <button type="button" aria-label={t('polls.card.delete')} title={t('polls.card.delete')} disabled={busy}
          onClick={() => setConfirmDelete(true)}
          className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-fg-muted hover:bg-bg-hover hover:text-danger disabled:opacity-50">
          <Trash2 className="size-4" aria-hidden />
        </button>
      </div> : null}
    </div>

    {metadata === null ? <p className="mt-3 text-xs text-fg-muted">{t('polls.card.cannotDecrypt')}</p> : null}

    <div className="mt-3 flex flex-col gap-2">
      {options.map((option) => {
        const count = countById.get(option.id) ?? 0
        const percent = item.totalVoters > 0 ? Math.round(count * 100 / item.totalVoters) : 0
        const checked = selected.includes(option.id)
        const correct = item.correctOptionId === option.id
        return <div key={option.id} className="relative overflow-hidden rounded-lg border border-border bg-bg">
          {showResults ? <div aria-hidden className="absolute inset-y-0 left-0 bg-accent/10 transition-[width]" style={{ width: `${Math.min(100, percent)}%` }} /> : null}
          <div className="relative flex items-center gap-2 px-2.5 py-2">
            {canVote ? <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-sm text-fg">
              {item.allowsMultiple
                ? <CheckboxControl checked={checked} disabled={busy || option.text === null} onChange={() => toggle(option.id)} />
                : <RadioControl name={`poll-${item.id}`} checked={checked} disabled={busy || option.text === null} onChange={() => toggle(option.id)} />}
              <span className="min-w-0 flex-1 truncate">{option.text ?? t('polls.card.optionUnavailable')}</span>
            </label> : <div className="flex min-w-0 flex-1 items-center gap-2 text-sm text-fg">
              {correct ? <Check className="size-4 shrink-0 text-success" aria-label={t('polls.card.correct')} /> : <span className="size-4 shrink-0" />}
              <span className="min-w-0 flex-1 truncate">{option.text ?? t('polls.card.optionUnavailable')}</span>
            </div>}
            {showResults ? <span className="shrink-0 text-xs tabular-nums text-fg-muted">{percent}% · {count}</span> : null}
            {ownPoll && option.userProposed && !closed ? <button type="button" aria-label={t('polls.card.removeOption')} title={t('polls.card.removeOption')} disabled={busy}
              onClick={() => { void run(() => actions.onRemoveOption(item.id, option.id)) }}
              className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-fg-muted hover:bg-bg-hover hover:text-danger disabled:opacity-50">
              <Trash2 className="size-3.5" aria-hidden />
            </button> : null}
          </div>
        </div>
      })}
    </div>

    {canVote ? <div className="mt-3 flex items-center justify-between gap-3">
      <span className="text-xs text-fg-muted">{t('polls.card.voters', { count: item.totalVoters })}</span>
      <Button size="sm" disabled={busy || selected.length === 0} loading={busy} onClick={() => { void run(() => actions.onVote(item.id, selected)) }}>
        {t(item.myVotes.length > 0 ? 'polls.card.changeVote' : 'polls.card.vote')}
      </Button>
    </div> : <div className="mt-3 flex items-center justify-between gap-3 text-xs text-fg-muted">
      <span>{t('polls.card.voters', { count: item.totalVoters })}</span>
      {item.myVotes.length > 0 ? <span>{t('polls.card.yourVote')}</span> : null}
    </div>}

    {!closed && item.allowsUserOptions ? <div className="mt-3 flex items-end gap-2 border-t border-border pt-3">
      <Input label={t('polls.card.propose')} hideLabel value={proposal} maxLength={256} placeholder={t('polls.card.propose')}
        disabled={busy} onChange={(event) => setProposal([...event.target.value].slice(0, 128).join(''))} />
      <Button variant="secondary" size="sm" disabled={busy || [...proposal.trim()].length === 0} onClick={() => {
        const value = proposal.trim()
        void run(async () => { await actions.onProposeOption(item.id, value); setProposal('') })
      }}>
        <Plus className="size-4" aria-hidden />{t('polls.card.addOption')}
      </Button>
    </div> : null}

    {error ? <p role="alert" className="mt-2 text-xs text-danger">{error}</p> : null}
    {item.closedAt === null && item.closesAt !== null ? <p className="mt-2 text-[11px] text-fg-muted">{t('polls.card.closesAt', { date: new Date(item.closesAt * 1000).toLocaleString() })}</p> : null}

    {confirmDelete ? <ConfirmDialog open title={t('polls.card.delete')} description={t('polls.card.deleteHint')}
      confirmLabel={t('polls.card.delete')} danger busy={busy} onClose={() => setConfirmDelete(false)}
      onConfirm={() => { void run(async () => { await actions.onRemove(item.id); setConfirmDelete(false) }) }} /> : null}
  </article>
}
