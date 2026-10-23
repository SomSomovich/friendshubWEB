import { X } from 'lucide-react'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { createPortal } from 'react-dom'
import { useCoreAvatarImage } from '../../hooks/useCoreAvatarImage'
import { useModalLayer } from '../ui/useModalLayer'

export function AvatarViewer({ open, src, label, onClose }: { open: boolean; src: string | null; label: string; onClose: () => void }) {
  const { t } = useTranslation()
  const viewerRef = useRef<HTMLDivElement>(null)
  const imageSrc = useCoreAvatarImage(src, { enabled: open })
  useModalLayer(open && src !== null, viewerRef, onClose)

  if (!open || src === null) return null

  return createPortal(
    <div ref={viewerRef} role="dialog" aria-modal="true" aria-label={t('profile.avatar')} tabIndex={-1} className="animate-fh-fade fixed inset-0 z-[80] flex items-center justify-center bg-black" onClick={onClose}>
      <button type="button" aria-label={t('common.close')} onClick={onClose} className="absolute top-3 right-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
        <X className="size-5" aria-hidden />
      </button>
      {imageSrc === null ? null : (
        <img src={imageSrc} alt={label} className="max-h-full max-w-full object-contain" onClick={(event) => event.stopPropagation()} />
      )}
    </div>,
    document.body,
  )
}
