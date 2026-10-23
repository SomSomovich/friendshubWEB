import { LogOut, Pencil, ShieldAlert } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { unsubscribeChannel } from '../../api/channels'
import { leaveConversation } from '../../api/conversations'
import { resolveAvatarUrl } from '../../api/avatars'
import { MemberRow } from '../conversation/MemberRow'
import { useConversationDetails } from '../../hooks/useConversationDetails'
import { useActionReporter } from '../../hooks/useActionReporter'
import {
  canOpenMemberProfile,
  isConversationStaff,
  useConversationMembers,
} from '../../hooks/useConversationMembers'
import { memberKey, useMemberLabels } from '../../hooks/useMemberLabels'
import { useToast } from '../../hooks/useToast'
import { requireAccountStore } from '../../state/accountRegistry'
import { useUiStore } from '../../state/uiStore'
import type { ConversationRecord } from '../../storage/db'
import type { Account } from '../../types'
import { formatDateOnly } from '../../utils/chatTime'
import { cn } from '../../utils/cn'
import { ConversationAvatar } from '../ui/ConversationAvatar'
import { Button } from '../ui/Button'
import { ConfirmDialog } from '../ui/ConfirmDialog'
import { Modal } from '../ui/Modal'
import { Skeleton } from '../ui/Skeleton'
import { EmptyState } from '../ui/EmptyState'
import { PanelError } from '../settings/PanelError'

export type ConversationProfileModalProps = {
  open: boolean
  account: Account
  conversation: ConversationRecord
  avatarUrl: string | null
  /** Closes the dialog without leaving the conversation. */
  onClose: () => void
  /** Opens the management screen; only offered to the owner and to admins. */
  onOpenSettings: () => void
  /** The account is no longer in the conversation, so the chat must be left. */
  onLeft: () => void
  /** A fresh private-resource 404 invalidates the open conversation too. */
  onAccessRevoked?: () => void
}

/**
 * A group's or a channel's profile — what tapping the chat's title opens.
 *
 * The member list is read only while the dialog is open, and only for a group or
 * a channel: a member list is what decides whether the settings pencil appears,
 * and a channel with ten thousand subscribers would otherwise be downloaded in
 * full every time its chat was opened.
 */
export function ConversationProfileModal({
  open,
  account,
  conversation,
  onClose,
  onOpenSettings,
  onLeft,
  onAccessRevoked,
}: ConversationProfileModalProps) {
  const { t, i18n } = useTranslation()
  const toast = useToast()
  const fail = useActionReporter('conversation')
  const openProfile = useUiStore((state) => state.openProfile)

  const isChannel = conversation.kind === 'channel'
  const manageable = conversation.kind === 'group' || conversation.kind === 'channel'
  const members = useConversationMembers(
    account,
    conversation.id,
    open && manageable ? conversation.kind : null,
  )
  const labels = useMemberLabels(account, members.members)
  const metadata = useConversationDetails(account, conversation.id, conversation.kind, open && manageable)

  const [confirmLeave, setConfirmLeave] = useState(false)
  const [busy, setBusy] = useState(false)

  const staff = isConversationStaff(members.self)
  const confirmedOwner = isConfirmedOwner(members)
  // Ownership must be transferred in settings before an owner can leave.
  const canLeave = (conversation.kind === 'group' || conversation.kind === 'channel') &&
    isConfirmedNonOwner(members)

  const title = metadata.data?.title ?? (isChannel ? t('conversation.channel') : t('conversation.group'))
  const preview = members.members.slice(0, MEMBER_PREVIEW)

  useEffect(() => {
    if (open && metadata.notFound) onAccessRevoked?.()
  }, [metadata.notFound, onAccessRevoked, open])

  async function leave(): Promise<void> {
    setBusy(true)
    try {
      if (isChannel) {
        await unsubscribeChannel(account, conversation.id)
      } else {
        await leaveConversation(account, conversation.id)
      }
      // The list still holds a row for a conversation that is gone.
      await requireAccountStore(account.id).getState().actions.loadConversations()
      setConfirmLeave(false)
      toast.notify({
        kind: 'success',
        message: isChannel ? t('conversation.unsubscribed') : t('conversation.left'),
      })
      onLeft()
    } catch (error) {
      fail(error)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <Modal
        open={open && manageable}
        onClose={onClose}
        title={isChannel ? t('conversation.channel') : t('conversation.group')}
        size="lg"
        headerAction={
          metadata.data !== null && staff ? (
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label={
                isChannel ? t('conversation.settings.titleChannel') : t('conversation.settings.titleGroup')
              }
              title={
                isChannel ? t('conversation.settings.titleChannel') : t('conversation.settings.titleGroup')
              }
              className={cn(
                'flex size-8 cursor-pointer items-center justify-center rounded-md text-fg-muted',
                'hover:bg-bg-hover hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent',
              )}
            >
              <Pencil className="size-4" aria-hidden />
            </button>
          ) : null
        }
        footer={
          metadata.data !== null && canLeave ? (
            <Button
              variant="danger"
              onClick={() => {
                setConfirmLeave(true)
              }}
            >
              <LogOut className="size-4" aria-hidden />
              {isChannel ? t('conversation.leave.channel') : t('conversation.leave.group')}
            </Button>
          ) : null
        }
      >
        {metadata.notFound ? (
          <EmptyState icon={ShieldAlert} title={t('conversation.privateUnavailable')} />
        ) : metadata.data === null ? (
          metadata.error === null
            ? <div className="flex flex-col gap-2"><Skeleton className="h-16 w-full rounded-lg" /><Skeleton className="h-16 w-full rounded-lg" /></div>
            : <PanelError message={metadata.error} onRetry={metadata.reload} />
        ) : <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <ConversationAvatar account={account} name={title} src={metadata.data.avatarUrl === undefined ? null : resolveAvatarUrl(metadata.data.avatarUrl)} size="xl" onNotFound={onAccessRevoked} />
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="truncate text-base font-semibold text-fg">{title}</span>
              <span className="text-sm text-fg-muted">
                {isChannel
                  ? t('conversation.subscriberCount', { count: metadata.data.memberCount })
                  : t('conversation.memberCount', { count: metadata.data.memberCount })}
              </span>
              <span className="text-xs text-fg-muted">{t(isChannel ? 'conversation.createdChannel' : 'conversation.createdGroup', { date: formatDateOnly(metadata.data.createdAt, i18n.language) })}</span>
            </div>
          </div>

          {metadata.data?.handle ? <p className="text-sm text-accent">@{metadata.data.handle}</p> : null}
          {metadata.data?.description ? <p className="text-sm text-fg-muted whitespace-pre-wrap break-words">{metadata.data.description}</p> : null}
          {members.loading ? (
            <div className="flex flex-col gap-1" role="status" aria-label={t('common.loading')}>
              <Skeleton className="h-10 w-full rounded-lg" />
              <Skeleton className="h-10 w-full rounded-lg" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          ) : members.failed ? (
            <p className="text-xs text-pretty text-fg-muted">{t('conversation.membersUnavailable')}</p>
          ) : (
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-semibold text-fg">
                {isChannel
                  ? t('conversation.members.channelTitle')
                  : t('conversation.members.title')}
              </h3>
              <ul className="flex flex-col gap-0.5">
                {preview.map((member) => (
                  <MemberRow
                    key={memberKey(member)}
                    member={member}
                    label={
                      labels.get(memberKey(member)) ??
                      (member.actorType === 'bot' ? t('conversation.bot') : t('chatList.unknownPeer'))
                    }
                    isSelf={member.id === account.id}
                    onOpen={
                      canOpenMemberProfile(member, account.id)
                        ? () => {
                            openProfile(member.id)
                          }
                        : undefined
                    }
                  />
                ))}
                {members.members.length > preview.length ? (
                  <li className="px-2 py-1 text-xs text-fg-muted">
                    {t('conversation.member.previewMore', {
                      count: members.members.length - preview.length,
                    })}
                  </li>
                ) : null}
              </ul>
            </div>
          )}

          {canLeave ? (
            <p className="text-xs text-pretty text-fg-muted">
              {isChannel ? t('conversation.leave.channelHint') : t('conversation.leave.groupHint')}
            </p>
          ) : confirmedOwner ? (
            <p className="text-xs text-pretty text-fg-muted">{t('conversation.leave.ownerNote')}</p>
          ) : null}
        </div>}
      </Modal>

      <ConfirmDialog
        open={confirmLeave}
        title={isChannel ? t('conversation.leave.channel') : t('conversation.leave.group')}
        description={isChannel ? t('conversation.leave.channelHint') : t('conversation.leave.groupHint')}
        confirmLabel={isChannel ? t('conversation.leave.channel') : t('conversation.leave.group')}
        danger
        busy={busy}
        onConfirm={() => {
          void leave()
        }}
        onClose={() => {
          setConfirmLeave(false)
        }}
      />
    </>
  )
}

function isConfirmedNonOwner(state: Pick<ReturnType<typeof useConversationMembers>, 'loading' | 'failed' | 'self'>): boolean {
  return !state.loading && !state.failed && state.self !== null && state.self.role !== 'owner'
}

function isConfirmedOwner(state: Pick<ReturnType<typeof useConversationMembers>, 'loading' | 'failed' | 'self'>): boolean {
  return !state.loading && !state.failed && state.self?.role === 'owner'
}

/** Members shown before the list is summarised as "and N more". */
const MEMBER_PREVIEW = 12
