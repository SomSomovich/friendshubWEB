import { useEffect, useRef, type RefObject } from 'react'

/**
 * The dialogs that are open, innermost last.
 *
 * Two can be open at once — a member's profile over a group's, an admin-rights
 * editor over a member list — and Escape must close the one in front. Both
 * listen on `document` with capture, and `stopPropagation` does not stop the
 * other listeners on the same node, so the browser will not decide this for us.
 */
const openModals: symbol[] = []

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

/** Adds an accessible overlay to the same topmost-dialog and focus stack. */
export function useModalLayer(open: boolean, panelRef: RefObject<HTMLElement | null>, onClose: () => void): void {
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return

    const token = Symbol('modal')
    openModals.push(token)
    const restoreFocusTo = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function focusableElements(): HTMLElement[] {
      const panel = panelRef.current
      if (panel === null) return []
      return [...panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)].filter(
        (element) => element.getClientRects().length > 0,
      )
    }

    function handleKeyDown(event: KeyboardEvent): void {
      if (openModals.at(-1) !== token) return
      if (event.key === 'Escape') {
        event.stopPropagation()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = focusableElements()
      const first = focusable.at(0)
      const last = focusable.at(-1)
      if (first === undefined || last === undefined) {
        event.preventDefault()
        panelRef.current?.focus()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown, true)
    ;(focusableElements().at(0) ?? panelRef.current)?.focus()
    return () => {
      const index = openModals.indexOf(token)
      if (index !== -1) openModals.splice(index, 1)
      document.removeEventListener('keydown', handleKeyDown, true)
      document.body.style.overflow = previousOverflow
      restoreFocusTo?.focus()
    }
  }, [open, panelRef])
}
