/** A strong whole-app shake and best-effort five-second mobile vibration. */
let animationTimer: ReturnType<typeof setTimeout> | null = null

export function triggerNudgeEffect(): void {
  const root = document.getElementById('root')
  if (root !== null) {
    if (animationTimer !== null) {
      clearTimeout(animationTimer)
    }
    root.classList.remove('fh-nudge-shake')
    // Restart the short keyframe when two nudges arrive close together.
    void root.offsetWidth
    root.classList.add('fh-nudge-shake')
    animationTimer = setTimeout(() => {
      root.classList.remove('fh-nudge-shake')
      animationTimer = null
    }, 5_000)
  }

  try {
    if (typeof navigator.vibrate === 'function') {
      // Twenty 180ms pulses with 70ms pauses make a five-second pattern. Some
      // browsers shorten or suppress vibration outside a foreground install.
      navigator.vibrate(Array.from({ length: 20 }, () => [180, 70]).flat())
    }
  } catch (error) {
    // Vibration is optional and some browsers reject it outside an active tab.
    console.debug('[nudge] vibration is unavailable', error)
  }
}
