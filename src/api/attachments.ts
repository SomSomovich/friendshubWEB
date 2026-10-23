import type { AccountAuth } from './auth'
import { callCoreApi } from './coreClient'

/**
 * Attachment transfer is a four-step dance with S3 in the middle: recommend a
 * chunk size, initialise the upload, PUT every chunk to its presigned URL, then
 * finalise. Chunk bytes are sealed by the WASM module before they get here.
 */

export type ChunkPlan = {
  chunkSize: number
  chunkCount: number
  chunkSizes: number[]
}

export type AttachmentUpload = {
  chunkIndex: number
  /** Exact sealed byte length the presigned PUT accepts. */
  sizeBytes: number
  /** Presigned PUT URL; valid for 15 minutes. */
  url: string
}

export type InitialisedAttachment = {
  attachmentId: string
  chunkCount: number
  totalSize: number
  uploads: AttachmentUpload[]
}

export type AttachmentChunk = {
  chunkIndex: number
  sizeBytes: number
  /** Presigned GET URL; valid for 15 minutes. */
  url: string
}

export type AttachmentDownload = {
  attachmentId: string
  totalSize: number
  chunkCount: number
  chunks: AttachmentChunk[]
}

export type AttachmentKind = 'attachment' | 'thumbnail'

/** The server may spend up to 60 seconds verifying and copying chunks in S3. */
const FINALIZE_TIMEOUT_MS = 75_000

export function recommendChunkSize(account: AccountAuth, totalSize: number): Promise<ChunkPlan> {
  return callCoreApi<ChunkPlan>('recommendChunkSize', [{ totalSize }], { account })
}

export function initAttachment(
  account: AccountAuth,
  input: { chunkSizes: number[]; conversationId: string; kind: AttachmentKind },
): Promise<InitialisedAttachment> {
  return callCoreApi<InitialisedAttachment>('initAttachment', [{
    chunkSizes: input.chunkSizes,
    conversationId: input.conversationId,
    kind: input.kind,
  }], { account })
}

/** The server verifies every chunk exists and has the declared size. */
export function finalizeAttachment(account: AccountAuth, attachmentId: string): Promise<void> {
  return callCoreApi<void>('finalizeAttachment', [{ attachmentId }], { account, timeoutMs: FINALIZE_TIMEOUT_MS })
}

/** A recipient (or forwarder) takes a claim so the blob is not garbage collected. */
export function claimAttachment(account: AccountAuth, attachmentId: string): Promise<void> {
  return callCoreApi<void>('claimAttachment', [{ attachmentId }], { account })
}

/** Drops this account's claim; the last one out deletes the blob. */
export function releaseAttachment(account: AccountAuth, attachmentId: string): Promise<void> {
  return callCoreApi<void>('releaseAttachment', [{ attachmentId }], { account })
}

export function getAttachmentChunks(
  account: AccountAuth,
  attachmentId: string,
): Promise<AttachmentDownload> {
  return callCoreApi<AttachmentDownload>('getAttachmentChunks', [{ attachmentId }], { account })
}

/**
 * Uploads one sealed chunk straight to S3.
 *
 * Core owns the presigned request and does not attach the FriendsHub session to
 * the object-storage host.
 */
export function putAttachmentChunk(uploadUrl: string, sealed: Uint8Array): Promise<void> {
  return callCoreApi<void>('putAttachmentChunk', [uploadUrl, sealed], {})
}

/** Downloads one sealed chunk; the bytes are returned as-is for `open_chunk`. */
export function fetchAttachmentChunk(downloadUrl: string): Promise<Uint8Array> {
  return callCoreApi<Uint8Array>('fetchAttachmentChunk', [downloadUrl], {})
}
