import { mapAttachmentKey, parseWith } from './parse'
import { callCore, toChunkIndex } from './runtime'
import type { AttachmentKey } from './types'

/**
 * Attachment crypto. Only individual chunks are sealed/opened here; slicing the
 * file, uploading the chunks and assembling them again is the caller's job
 * (see `src/crypto/attachments.ts`).
 */

/**
 * Fresh symmetric key and base nonce for ONE attachment. The key travels to the
 * recipient in a separate `ENVELOPE_TYPE_ATTACHMENT_KEY` envelope — it is never
 * uploaded alongside the ciphertext.
 */
export function generateAttachmentKey(): Promise<AttachmentKey> {
  return callCore('generate_attachment_key', (core) =>
    parseWith('generate_attachment_key', core.generate_attachment_key(), mapAttachmentKey),
  )
}

/** Seals one chunk: ciphertext plus a 16-byte Poly1305 tag. */
export function sealChunk(
  keyHex: string,
  baseNonceHex: string,
  chunkIndex: number,
  plaintext: Uint8Array,
): Promise<Uint8Array> {
  return callCore('seal_chunk', (core) =>
    core.seal_chunk(keyHex, baseNonceHex, toChunkIndex(chunkIndex, 'seal_chunk'), plaintext),
  )
}

/** Opens one chunk. Throws (as `WasmError`) when authentication fails. */
export function openChunk(
  keyHex: string,
  baseNonceHex: string,
  chunkIndex: number,
  sealed: Uint8Array,
): Promise<Uint8Array> {
  return callCore('open_chunk', (core) =>
    core.open_chunk(keyHex, baseNonceHex, toChunkIndex(chunkIndex, 'open_chunk'), sealed),
  )
}
