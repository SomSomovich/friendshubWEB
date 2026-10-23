import { getSetting, updateSetting } from '../storage/settings'

const finishedIncomingCalls = new Map<string, number>()
const FINISHED_CALL_RETENTION_MS = 24 * 60 * 60_000
const MAX_FINISHED_CALLS = 512

function incomingCallKey(accountId: string, callId: string): string {
  return `${accountId}:${callId}`
}

function finishedIncomingCallsSettingKey(accountId: string): string {
  return `calls:finished-incoming:${accountId}`
}

type FinishedIncomingCallRecord = { callId: string; finishedAt: number }

function parseFinishedIncomingCalls(value: string | null): FinishedIncomingCallRecord[] {
  if (value === null) return []
  try {
    const parsed: unknown = JSON.parse(value)
    if (!Array.isArray(parsed)) return []
    return parsed.flatMap((entry: unknown) => {
      if (typeof entry !== 'object' || entry === null) return []
      const record = entry as Partial<FinishedIncomingCallRecord>
      return typeof record.callId === 'string' && record.callId.length > 0 &&
        typeof record.finishedAt === 'number' && Number.isFinite(record.finishedAt)
        ? [{ callId: record.callId, finishedAt: record.finishedAt }]
        : []
    })
  } catch {
    return []
  }
}

function pruneFinishedIncomingCalls(): void {
  const cutoff = Date.now() - FINISHED_CALL_RETENTION_MS
  for (const [key, finishedAt] of finishedIncomingCalls) {
    if (finishedAt < cutoff) finishedIncomingCalls.delete(key)
  }
}

function rememberFinishedIncomingCall(accountId: string, callId: string, finishedAt: number): void {
  const key = incomingCallKey(accountId, callId)
  finishedIncomingCalls.delete(key)
  finishedIncomingCalls.set(key, finishedAt)
  while (finishedIncomingCalls.size > MAX_FINISHED_CALLS) {
    const oldest = finishedIncomingCalls.keys().next().value
    if (oldest === undefined) break
    finishedIncomingCalls.delete(oldest)
  }
}

/** Checks the in-memory and persisted dedupe records before ringing an offer. */
export async function hasFinishedIncomingCall(accountId: string, callId: string): Promise<boolean> {
  pruneFinishedIncomingCalls()
  const key = incomingCallKey(accountId, callId)
  if (finishedIncomingCalls.has(key)) return true

  try {
    const records = parseFinishedIncomingCalls(
      await getSetting(finishedIncomingCallsSettingKey(accountId)),
    )
    const cutoff = Date.now() - FINISHED_CALL_RETENTION_MS
    for (const record of records) {
      if (record.finishedAt >= cutoff) {
        rememberFinishedIncomingCall(accountId, record.callId, record.finishedAt)
      }
    }
  } catch (error) {
    console.warn('[calls] finished incoming calls could not be loaded', error)
  }

  return finishedIncomingCalls.has(key)
}

/** Saves a local dedupe record so a redelivered finished offer cannot ring. */
export function recordFinishedIncomingCall(
  accountId: string,
  callId: string,
  finishedAt = Date.now(),
): Promise<void> {
  rememberFinishedIncomingCall(accountId, callId, finishedAt)
  return updateSetting(finishedIncomingCallsSettingKey(accountId), (value) => {
    const cutoff = Date.now() - FINISHED_CALL_RETENTION_MS
    const recent = new Map(
      parseFinishedIncomingCalls(value)
        .filter((record) => record.finishedAt >= cutoff)
        .map((record) => [record.callId, record.finishedAt]),
    )
    recent.delete(callId)
    recent.set(callId, finishedAt)
    while (recent.size > MAX_FINISHED_CALLS) {
      const oldest = recent.keys().next().value
      if (oldest === undefined) break
      recent.delete(oldest)
    }
    return JSON.stringify([...recent].map(([finishedCallId, at]) => ({ callId: finishedCallId, finishedAt: at })))
  })
}
