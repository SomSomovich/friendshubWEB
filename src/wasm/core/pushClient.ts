import type { Account, Envelope } from '../../types'
import { WsError } from '../../ws/errors'
import type { WsClientEvents } from '../../ws/events'
import { TypedEmitter } from '../../ws/emitter'
import type { BrowserPushClient } from './index'

const DEFAULT_RECEIPT_TIMEOUT_MS = 30_000

type AccountAuth = Pick<Account, 'sessionToken' | 'deviceNumber'>
type RawRecord = Record<string, unknown>

/**
 * Adapter from friendshub-core's BrowserPushClient to the event and method
 * contract used by the existing WEB connection and state layers.
 *
 * The generated binding exposes the same normalized camelCase payloads as the
 * WEB transport: UUIDs are strings, ciphertext is hex, and poll metadata is
 * base64. This adapter keeps that contract while managing the generated Rust
 * object's lifetime and waiting for upload receipts.
 */
export class WasmPushClient extends TypedEmitter<WsClientEvents> {
  private readonly client: BrowserPushClient
  private readonly receiptTimeoutMs: number
  private closed = false
  private closePromise: Promise<void> | null = null

  constructor(client: BrowserPushClient, options: { receiptTimeoutMs?: number } = {}) {
    super()
    this.client = client
    this.receiptTimeoutMs = options.receiptTimeoutMs ?? DEFAULT_RECEIPT_TIMEOUT_MS
    this.installCallbacks()
  }

  get isConnected(): boolean {
    return !this.closed && this.client.isConnected
  }

  /** Starts the core-owned reconnect loop without blocking sign-in on ServerHello. */
  async connect(account: AccountAuth, signal?: AbortSignal): Promise<void> {
    this.assertOpen()
    const start = this.client.start as unknown as (...args: unknown[]) => Promise<unknown>
    const pending = signal === undefined
      ? start.call(this.client, account.sessionToken, account.deviceNumber)
      : start.call(this.client, account.sessionToken, account.deviceNumber, signal)
    void pending.catch((cause: unknown) => {
      if (!this.closed && signal?.aborted !== true) {
        console.warn('[ws] the core push connection stopped before ServerHello', cause)
      }
    })
  }

  /** Stops the connection and releases the generated Rust client exactly once. */
  async close(): Promise<void> {
    if (this.closePromise !== null) return this.closePromise
    const closing = Promise.resolve()
      .then(() => this.client.close())
      .then(() => undefined)
      .finally(() => {
        this.closed = true
        this.client.free()
      })
    this.closePromise = closing
    return closing
  }

  uploadEnvelopes(envelopes: Envelope[]): Promise<void> {
    return this.uploadEnvelopesAndWaitForReceipt(envelopes).then(() => undefined)
  }

  /**
   * Queues an upload and waits until the server receipt covers every envelope.
   * Listeners are detached on success, disconnect, timeout, or send failure.
   */
  async uploadEnvelopesAndWaitForReceipt(envelopes: Envelope[]): Promise<number | null> {
    if (envelopes.length === 0) return null
    this.assertOpen()

    const expected = new Set(envelopes.map((envelope) => envelope.envelopeId))
    const firstEnvelopeId = envelopes[0]?.envelopeId
    const missing = new Set(expected)
    let firstServerTimestamp = 0
    let timer: ReturnType<typeof setTimeout> | null = null
    const detachListeners: Array<() => void> = []

    const receipt = new Promise<number>((resolve, reject) => {
      const fail = (error: WsError): void => reject(error)

      detachListeners.push(this.on('receipt', ({ envelopeIds, serverTimestamps }) => {
        for (const [index, envelopeId] of envelopeIds.entries()) {
          if (!missing.delete(envelopeId)) continue
          const serverTimestamp = serverTimestamps[index]
          if (envelopeId === firstEnvelopeId && serverTimestamp !== undefined) {
            firstServerTimestamp = serverTimestamp
          }
        }

        if (missing.size === 0) {
          if (firstServerTimestamp <= 0) {
            fail(new WsError('the server receipt had no valid timestamp', { code: 'receipt_invalid' }))
          } else {
            resolve(firstServerTimestamp)
          }
        }
      }))
      detachListeners.push(this.on('disconnected', () => {
        fail(new WsError('the socket disconnected before the upload was confirmed', { code: 'closed' }))
      }))
      timer = setTimeout(() => {
        fail(new WsError('the server did not confirm the envelope upload', { code: 'receipt_timeout' }))
      }, this.receiptTimeoutMs)
    })

    try {
      const [serverTimestamp] = await Promise.all([
        receipt,
        this.client.upload_envelopes(envelopes),
      ])
      return serverTimestamp
    } finally {
      if (timer !== null) clearTimeout(timer)
      for (const detach of detachListeners) detach()
    }
  }

  ackEnvelopes(envelopeIds: string[]): Promise<void> {
    this.assertOpen()
    return this.client.ack_envelopes(envelopeIds)
  }

  sendTyping(conversationId: string): void {
    this.assertOpen()
    this.client.send_typing(conversationId)
  }

  sendNudge(conversationId: string, targetAccountId: string): void {
    this.assertOpen()
    this.client.send_nudge(conversationId, targetAccountId)
  }

  requestHistory(targetDeviceNumber: number, conversationIds: string[]): void {
    this.assertOpen()
    this.client.request_history(targetDeviceNumber, conversationIds)
  }

  private installCallbacks(): void {
    this.client.set_on_connected((payload: unknown) => this.dispatch('connected', () => {
      this.emit('connected', asEvent('connected', payload))
    }))
    this.client.set_on_disconnected((payload: unknown) => this.dispatch('disconnected', () => {
      const event = asRecord(payload)
      this.emit('disconnected', {
        reason: stringValue(event.reason),
        final: booleanValue(event.final),
      })
    }))
    this.client.set_on_delivery((payload: unknown) => this.dispatch('delivery', () => {
      const event = asRecord(payload)
      const values = Array.isArray(event.envelopes) ? event.envelopes : []
      const envelopes = values.filter(isEnvelope)
      if (envelopes.length !== values.length) {
        console.error('[ws:wasm] skipped malformed normalized envelopes')
      }
      if (envelopes.length > 0) this.emit('delivery', { envelopes })
    }))
    this.client.set_on_receipt((payload: unknown) => this.dispatch('receipt', () => {
      const event = asRecord(payload)
      const ids = Array.isArray(event.envelopeIds) ? event.envelopeIds : []
      const timestamps = Array.isArray(event.serverTimestamps) ? event.serverTimestamps : []
      const envelopeIds: string[] = []
      const serverTimestamps: number[] = []
      for (const [index, id] of ids.entries()) {
        if (typeof id !== 'string') continue
        envelopeIds.push(id)
        serverTimestamps.push(numberValue(timestamps[index]))
      }
      this.emit('receipt', { envelopeIds, serverTimestamps })
    }))
    this.client.set_on_presence((payload: unknown) => this.dispatch('presence', () => {
      this.emit('presence', asEvent('presence', payload))
    }))
    this.client.set_on_typing((payload: unknown) => this.dispatch('typing', () => {
      this.emit('typing', asEvent('typing', payload))
    }))
    this.client.set_on_read_receipt((payload: unknown) => this.dispatch('readReceipt', () => {
      this.emit('readReceipt', asEvent('readReceipt', payload))
    }))
    this.client.set_on_bot_message((payload: unknown) => this.dispatch('botMessage', () => {
      this.emit('botMessage', asEvent('botMessage', payload))
    }))
    this.client.set_on_bot_message_edited((payload: unknown) => this.dispatch('botMessageEdited', () => {
      const event = asRecord(payload)
      this.emit('botMessageEdited', {
        messageId: stringValue(event.messageId),
        text: stringValue(event.text),
        replyMarkup: nullableString(event.replyMarkup),
        editedAt: numberValue(event.editedAt),
      })
    }))
    this.client.set_on_bot_message_deleted((payload: unknown) => this.dispatch('botMessageDeleted', () => {
      const event = asRecord(payload)
      this.emit('botMessageDeleted', {
        messageId: stringValue(event.messageId),
        deletedAt: numberValue(event.deletedAt),
      })
    }))
    this.client.set_on_channel_post((payload: unknown) => this.dispatch('channelPost', () => {
      this.emit('channelPost', asEvent('channelPost', payload))
    }))
    this.client.set_on_conversation_updated((payload: unknown) => this.dispatch('conversationUpdated', () => {
      this.emit('conversationUpdated', asEvent('conversationUpdated', payload))
    }))
    this.client.set_on_history_request_relay((payload: unknown) => this.dispatch('historyRequest', () => {
      this.emit('historyRequest', asEvent('historyRequest', payload))
    }))
    this.client.set_on_nudge((payload: unknown) => this.dispatch('nudge', () => {
      this.emit('nudge', asEvent('nudge', payload))
    }))
    this.client.set_on_nudge_result((payload: unknown) => this.dispatch('nudgeResult', () => {
      this.emit('nudgeResult', asEvent('nudgeResult', payload))
    }))
    this.client.set_on_conversation_expired((payload: unknown) => this.dispatch('conversationExpired', () => {
      this.emit('conversationExpired', asEvent('conversationExpired', payload))
    }))
    this.client.set_on_scheduled_created((payload: unknown) => this.dispatch('scheduledCreated', () => {
      this.emit('scheduledCreated', asEvent('scheduledCreated', payload))
    }))
    this.client.set_on_scheduled_cancelled((payload: unknown) => this.dispatch('scheduledCancelled', () => {
      this.emit('scheduledCancelled', asEvent('scheduledCancelled', payload))
    }))
    this.client.set_on_folders_updated((payload: unknown) => this.dispatch('foldersUpdated', () => {
      this.emit('foldersUpdated', asEvent('foldersUpdated', payload))
    }))
    this.client.set_on_poll_updated((payload: unknown) => this.dispatch('pollUpdated', () => {
      this.emit('pollUpdated', asEvent('pollUpdated', payload))
    }))
    this.client.set_on_poll_deleted((payload: unknown) => this.dispatch('pollDeleted', () => {
      this.emit('pollDeleted', asEvent('pollDeleted', payload))
    }))
    this.client.set_on_server_error((payload: unknown) => this.dispatch('error', () => {
      const event = asEvent('error', payload)
      const code = stringValue(event.code)
      const message = code === 'internal' ? 'internal server error' : stringValue(event.message)
      const reference = nullableString(event.reference)?.trim() || null
      this.emit('error', {
        code,
        message,
        fatal: booleanValue(event.fatal),
        reference,
      })
    }))
    this.client.set_on_fatal_error((payload: unknown) => this.dispatch('fatal', () => {
      const event = asEvent('fatal', payload)
      const code = stringValue(event.code)
      if (code === 'flood') return
      this.emit('fatal', { code, message: stringValue(event.message) })
    }))

    // These diagnostics have no matching WsClientEvents entry. Keep them visible
    // without inventing server-error events that the TypeScript client never sent.
    this.client.set_on_transport_error((payload: unknown) => this.logDiagnostic('transport', payload))
    this.client.set_on_protocol_error((payload: unknown) => this.logDiagnostic('protocol', payload))
    this.client.set_on_callback_error((payload: unknown) => this.logDiagnostic('callback', payload))
  }

  private dispatch(event: string, callback: () => void): void {
    try {
      callback()
    } catch (error) {
      console.error(`[ws:wasm] failed to normalize ${event} event`, error)
    }
  }

  private logDiagnostic(kind: string, payload: unknown): void {
    this.dispatch(kind, () => {
      const event = asRecord(payload)
      console.error(`[ws:wasm] ${kind} error: ${stringValue(event.message)}`)
    })
  }

  private assertOpen(): void {
    if (this.closed || this.closePromise !== null) {
      throw new WsError('the socket client is already closed', { code: 'closed' })
    }
  }
}

function asRecord(value: unknown): RawRecord {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new TypeError('expected an event object')
  }
  return value as RawRecord
}

function asEvent<K extends keyof WsClientEvents>(_event: K, value: unknown): WsClientEvents[K] {
  asRecord(value)
  return value as WsClientEvents[K]
}

function isEnvelope(value: unknown): value is Envelope {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const envelope = value as Partial<Envelope>
  return typeof envelope.envelopeId === 'string'
    && typeof envelope.senderAccountId === 'string'
    && typeof envelope.senderDeviceNumber === 'number'
    && typeof envelope.recipientAccountId === 'string'
    && typeof envelope.recipientDeviceNumber === 'number'
    && typeof envelope.envelopeType === 'number'
    && typeof envelope.isPrekeyMessage === 'boolean'
    && typeof envelope.ciphertext === 'string'
    && typeof envelope.clientTimestamp === 'number'
    && (envelope.conversationId === null || typeof envelope.conversationId === 'string')
    && typeof envelope.senderIsBot === 'boolean'
    && (envelope.sendAt === undefined || typeof envelope.sendAt === 'number')
}

function numberValue(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0
}

function stringValue(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function nullableString(value: unknown): string | null {
  return typeof value === 'string' ? value : null
}

function booleanValue(value: unknown): boolean {
  return value === true
}
