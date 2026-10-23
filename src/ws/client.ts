import type { Account, Envelope } from '../types'
import type { WsClientEvents } from './events'

type AccountAuth = Pick<Account, 'sessionToken' | 'deviceNumber'>

/**
 * App-facing push transport contract. The implementation lives in
 * `friendshub-core`; this structural type keeps UI and crypto state independent
 * from the transport binding.
 */
export type WsClientLike = {
  readonly isConnected: boolean
  connect(account: AccountAuth, signal?: AbortSignal): Promise<void>
  close(): Promise<void>
  uploadEnvelopes(envelopes: Envelope[]): Promise<void>
  uploadEnvelopesAndWaitForReceipt(envelopes: Envelope[]): Promise<number | null>
  ackEnvelopes(envelopeIds: string[]): Promise<void>
  sendTyping(conversationId: string): void
  sendNudge(conversationId: string, targetAccountId: string): void
  requestHistory(targetDeviceNumber: number, conversationIds: string[]): void
  on<K extends keyof WsClientEvents & string>(
    event: K,
    listener: (payload: WsClientEvents[K]) => void,
  ): () => void
}
