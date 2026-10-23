import type { CallPayload } from '../crypto/payloads'
import type { Account, Envelope } from '../types'
import { getWasmCallController } from './wasmController'

/** Routes one already-decrypted call envelope into friendshub-core. */
export async function handleCallSignal(
  account: Account,
  envelope: Envelope,
  payload: CallPayload | null,
): Promise<void> {
  const controller = await getWasmCallController(account)
  await controller.handleSignal(envelope.senderAccountId, envelope.conversationId, payload)
}
