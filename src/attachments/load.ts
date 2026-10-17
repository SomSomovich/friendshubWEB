import { downloadAttachment } from '../crypto/attachments'
import { saveAttachment } from '../storage/attachments'
import type { AttachmentRecord } from '../storage/db'
import { cacheMedia, getCachedMedia } from '../storage/mediaCache'
import type { Account } from '../types'
import { detectMime, type AttachmentMime } from './mime'

/**
 * Fetching an attachment's bytes and turning them into something a page can show.
 *
 * The object URL is cached per attachment id, because the alternative is
 * downloading and unsealing a whole photo again every time the transcript
 * re-renders. The cache is bounded and revokes what it drops: an object URL pins
 * its blob in memory for the life of the document.
 */

/** Enough for a screenful of thumbnails, and small enough not to hold a video each. */
const MAX_CACHED = 24

type Cached = { url: string; mime: AttachmentMime }

const cache = new Map<string, Cached>()
/** In-flight downloads, so two components asking at once share one transfer. */
const pending = new Map<string, Promise<Cached>>()

export type LoadedAttachment = Cached

export async function loadAttachment(
  account: Account,
  attachment: AttachmentRecord,
): Promise<LoadedAttachment> {
  const cacheKey = `${account.id}:${attachment.id}`
  const cached = cache.get(cacheKey)
  if (cached !== undefined) {
    return cached
  }

  const inFlight = pending.get(cacheKey)
  if (inFlight !== undefined) {
    return inFlight
  }

  const transfer = transferAttachment(account, attachment, cacheKey).finally(() => {
    pending.delete(cacheKey)
  })
  pending.set(cacheKey, transfer)
  return transfer
}

/** Frees one attachment's memory; called when a viewer closes over a large file. */
export function releaseAttachment(attachmentId: string, accountId?: string): void {
  const cacheKey = accountId === undefined ? attachmentId : `${accountId}:${attachmentId}`
  const cached = cache.get(cacheKey)
  if (cached === undefined) {
    return
  }
  URL.revokeObjectURL(cached.url)
  cache.delete(cacheKey)
}

async function transferAttachment(
  account: Account,
  attachment: AttachmentRecord,
  cacheKey: string,
): Promise<LoadedAttachment> {
  const persisted = await getCachedMedia(account.id, attachment.id).catch((error: unknown) => {
    console.warn('[attachments] cached media could not be read', error)
    return null
  })
  if (persisted !== null && persisted.contentType.length > 0) {
    const mime: AttachmentMime = {
      type: persisted.contentType,
      family: persisted.family,
      videoCircle: persisted.videoCircle,
    }
    const loaded: Cached = {
      url: URL.createObjectURL(new Blob([persisted.blob], { type: persisted.contentType })),
      mime,
    }
    remember(cacheKey, loaded)
    return loaded
  }

  const blob = await downloadAttachment(account, attachment)
  const bytes = new Uint8Array(await blob.arrayBuffer())

  // The protocol carries no content type, so the bytes say what they are. The
  // whole array is handed over — a view, not a copy — because how much of it is
  // worth reading is the sniffer's business: a WebM's track list sits past the
  // first hundred bytes, and a fixed prefix here is how a voice note came to be
  // drawn as a video.
  const mime = detectMime(bytes)
  const typed = new Blob([blob], { type: mime.type })
  const loaded: Cached = { url: URL.createObjectURL(typed), mime }

  await cacheMedia({
    accountId: account.id,
    conversationId: attachment.conversationId,
    attachmentId: attachment.id,
    blob: typed,
    contentType: mime.type,
    family: mime.family,
    videoCircle: mime.videoCircle,
    size: typed.size,
    lastAccessedAt: Date.now(),
  }).catch((error: unknown) => {
    // Persistence is an optimization; a quota or private-mode failure must not
    // keep a successfully decrypted file from being displayed.
    console.warn('[attachments] media could not be cached locally', error)
  })

  await rememberContentType(attachment, mime.type)
  remember(cacheKey, loaded)
  return loaded
}

/**
 * Stores what the bytes turned out to be.
 *
 * Not decoration: without it, every visit to the conversation would download the
 * file again before it could decide how to draw it.
 */
async function rememberContentType(
  attachment: AttachmentRecord,
  contentType: string,
): Promise<void> {
  if (attachment.contentType === contentType) {
    return
  }
  try {
    await saveAttachment({ ...attachment, contentType })
  } catch (error) {
    // A record that cannot be updated costs a repeated sniff, not the file.
    console.warn('[attachments] the content type could not be stored', error)
  }
}

function remember(cacheKey: string, loaded: Cached): void {
  cache.set(cacheKey, loaded)

  while (cache.size > MAX_CACHED) {
    const oldest = cache.keys().next()
    if (oldest.done === true) {
      break
    }
    releaseAttachment(oldest.value)
  }
}
