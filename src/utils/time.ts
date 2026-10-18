/**
 * Time sources live here so the unit used by a given field is decided once.
 *
 * The server speaks Unix *seconds* everywhere, and that is what gets persisted
 * for wire timestamps. Local bookkeeping that needs finer resolution (cache
 * expiry) uses milliseconds.
 */

/** Unix seconds — for anything that mirrors a server timestamp. */
export function nowSeconds(): number {
  return Math.floor(Date.now() / 1000)
}

/** A null expiry means unmuted; a future timestamp (including the forever sentinel) means muted. */
export function isMuteActive(mutedUntil: number | null, now = nowSeconds()): boolean {
  return mutedUntil !== null && mutedUntil > now
}

/** Largest Unix-seconds value representable by a JavaScript Date. */
const MAX_DATE_SECONDS = 8_640_000_000_000

/** Whether a Unix-seconds timestamp can safely be used to construct a Date. */
export function isValidUnixTimestamp(seconds: number): boolean {
  return Number.isFinite(seconds) && Math.abs(seconds) <= MAX_DATE_SECONDS
}

/** Replaces malformed or out-of-range wire timestamps with a safe fallback. */
export function normalizeUnixTimestamp(seconds: number, fallback = nowSeconds()): number {
  if (isValidUnixTimestamp(seconds)) {
    return seconds
  }
  return isValidUnixTimestamp(fallback) ? fallback : nowSeconds()
}

/** Epoch milliseconds — for local TTLs, where whole seconds are too coarse. */
export function nowMillis(): number {
  return Date.now()
}
