import { Copy, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { createInvite, listInvites, revokeInvite, type Invite, type InviteKind } from '../../api/groups'
import { useActionReporter } from '../../hooks/useActionReporter'
import { useCopy } from '../../hooks/useCopy'
import { useToast } from '../../hooks/useToast'
import { joinPath } from '../../router/paths'
import type { Account } from '../../types'
import { formatDateOnly } from '../../utils/chatTime'
import { Button } from '../ui/Button'
import { SettingsCard } from '../settings/Section'
import { Skeleton } from '../ui/Skeleton'

export type GroupInvitesPanelProps = {
  account: Account
  conversationId: string
}

/** Invitation links shared by groups and channels. */
export function GroupInvitesPanel({ account, conversationId }: GroupInvitesPanelProps) {
  const { t, i18n } = useTranslation()
  const toast = useToast()
  const fail = useActionReporter('conversation')
  const copy = useCopy()

  const [invites, setInvites] = useState<Invite[] | null>(null)
  const [busy, setBusy] = useState(false)
  const mutationVersionRef = useRef(0)

  useEffect(() => {
    let cancelled = false
    const mutationVersion = mutationVersionRef.current
    void listInvites(account, conversationId)
      .then((loaded) => {
        if (!cancelled && mutationVersionRef.current === mutationVersion) {
          setInvites(loaded)
        }
      })
      .catch((error: unknown) => {
        if (!cancelled && mutationVersionRef.current === mutationVersion) {
          fail(error)
          setInvites([])
        }
      })
    return () => {
      cancelled = true
    }
  }, [account, conversationId, fail])

  async function create(kind: InviteKind): Promise<void> {
    setBusy(true)
    try {
      const invite = await createInvite(account, conversationId, kind)
      mutationVersionRef.current += 1
      setInvites((current) => [invite, ...(current ?? [])])
      toast.notify({ kind: 'success', message: t('conversation.invites.created') })
    } catch (error) {
      fail(error)
    } finally {
      setBusy(false)
    }
  }

  async function revoke(invite: Invite): Promise<void> {
    setBusy(true)
    try {
      await revokeInvite(account, invite.id)
      mutationVersionRef.current += 1
      setInvites((current) => (current ?? []).filter((entry) => entry.id !== invite.id))
      toast.notify({ kind: 'success', message: t('conversation.invites.revoked') })
    } catch (error) {
      fail(error)
    } finally {
      setBusy(false)
    }
  }

  return (
    <SettingsCard title={t('conversation.invites.title')} description={t('conversation.invites.description')}>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="secondary"
          size="sm"
          disabled={busy}
          onClick={() => {
            void create('permanent')
          }}
        >
          {t('conversation.invites.createPermanent')}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={busy}
          onClick={() => {
            void create('one_time')
          }}
        >
          {t('conversation.invites.createOneTime')}
        </Button>
      </div>

      {invites === null ? (
        <div className="flex flex-col gap-1" role="status" aria-label={t('common.loading')}>
          <Skeleton className="h-9 w-full rounded-lg" />
          <Skeleton className="h-9 w-full rounded-lg" />
        </div>
      ) : invites.length === 0 ? (
        <p className="text-xs text-fg-muted">{t('conversation.invites.empty')}</p>
      ) : (
        <ul className="flex flex-col gap-0.5">
          {invites.map((invite) => (
            <li
              key={invite.id}
              className="flex flex-wrap items-center gap-2 rounded-lg border border-border px-2 py-1.5"
            >
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-sm text-fg">
                  {invite.kind === 'one_time'
                    ? t('conversation.invites.kind.oneTime')
                    : t('conversation.invites.kind.permanent')}
                </span>
                <span className="text-xs text-fg-muted">
                  {t('conversation.invites.used', { count: invite.usedCount })} ·{' '}
                  {formatDateOnly(invite.createdAt, i18n.language)}
                </span>
              </span>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  void copy(`${window.location.origin}${joinPath(invite.token)}`)
                }}
              >
                <Copy className="size-4" aria-hidden />
                {t('conversation.invites.copy')}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                disabled={busy}
                onClick={() => {
                  void revoke(invite)
                }}
              >
                <Trash2 className="size-4" aria-hidden />
                {t('conversation.invites.revoke')}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </SettingsCard>
  )
}
