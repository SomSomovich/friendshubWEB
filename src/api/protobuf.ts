import { fh } from './proto/rest'
import routeManifest from './rest-protobuf-routes.json'

export const PROTOBUF_MEDIA_TYPE = 'application/x-protobuf'

type ProtoRoute = {
  method: string
  path: string
  request: string | null
  response: string | null
  responseShape: 'object' | 'items'
  rawRequest: boolean
}

type ProtoMessageType = {
  encode(message: Record<string, unknown>): { finish(): Uint8Array }
  decode(bytes: Uint8Array): unknown
  verify(message: Record<string, unknown>): string | null
  toObject(
    message: object,
    options: { defaults: boolean; arrays: boolean; objects: boolean; longs: typeof Number },
  ): Record<string, unknown>
}

export type ProtobufRequestContext = {
  route: ProtoRoute | null
  responseType: string | null
  responseShape: 'object' | 'items'
  requestKind: 'none' | 'protobuf' | 'raw' | 'unknown'
}

const ROUTES: readonly ProtoRoute[] = (routeManifest as { routes: ProtoRoute[] }).routes
  .slice()
  .sort((left, right) => staticSegmentCount(right.path) - staticSegmentCount(left.path))

const ARRAY_WRAPPERS: Readonly<Record<string, readonly string[]>> = {
  'identity.AccountsBatchRequest': ['accountIds'],
  'identity.SetProfileFieldsRequest': ['fields'],
  'identity.BatchLookupRequest': ['handles'],
  'chat.CreatePollRequest': ['optionIds'],
  'chat.VoteRequest': ['optionIds'],
  'community.UpsertDiscoverProfileRequest': ['interests'],
  'community.InitAttachmentRequest': ['chunkSizes'],
}

const ROOTS: Readonly<Record<string, Record<string, unknown>>> = {
  rest: fh.rest as unknown as Record<string, unknown>,
  identity: fh.rest.identity as unknown as Record<string, unknown>,
  chat: fh.rest.chat as unknown as Record<string, unknown>,
  community: fh.rest.community as unknown as Record<string, unknown>,
}

/**
 * Finds the protobuf contract for a first-party request. Unknown first-party
 * paths still use protobuf errors, but cannot accidentally send a JSON body.
 */
export function protobufContextForRequest(
  method: string,
  requestUrl: string,
  apiBaseUrl: string,
): ProtobufRequestContext | null {
  const target = parseUrl(requestUrl, apiBaseUrl)
  const apiBase = parseUrl(apiBaseUrl, apiBaseUrl)
  if (target === null || apiBase === null || target.origin !== apiBase.origin) return null

  if (target.pathname === '/health') {
    if (method !== 'GET' && method !== 'HEAD') {
      return { route: null, responseType: null, responseShape: 'object', requestKind: 'unknown' }
    }
    return {
      route: null,
      responseType: method === 'HEAD' ? null : 'HealthResponse',
      responseShape: 'object',
      requestKind: 'none',
    }
  }

  const apiPrefix = apiBase.pathname.replace(/\/+$/u, '')
  if (apiPrefix.length === 0 || !target.pathname.startsWith(`${apiPrefix}/`)) return null
  const path = target.pathname.slice(apiPrefix.length)

  if (isRawAvatarDownload(method, path)) return null

  const routeMethod = method === 'HEAD' ? 'GET' : method
  const route = ROUTES.find((candidate) => candidate.method === routeMethod && matchesPath(candidate.path, path)) ?? null
  if (route === null) {
    return { route: null, responseType: null, responseShape: 'object', requestKind: 'unknown' }
  }
  return {
    route,
    responseType: method === 'HEAD' ? null : route.response,
    responseShape: route.responseShape,
    requestKind: method === 'HEAD' ? 'none' : route.rawRequest ? 'raw' : route.request === null ? 'none' : 'protobuf',
  }
}

export function encodeProtobufRequest(context: ProtobufRequestContext, body: unknown): Uint8Array {
  const requestType = context.route?.request
  if (requestType === null || requestType === undefined) {
    throw new Error('This REST route has no protobuf request schema')
  }

  const Type = resolveMessageType(requestType)
  const normalized = normalizeRequestBody(body, requestType)
  const fieldNames = messageFieldNames(Type)
  for (const fieldName of Object.keys(normalized)) {
    if (!fieldNames.has(fieldName)) {
      throw new Error(`Unknown field "${fieldName}" for protobuf request ${requestType}`)
    }
  }
  const validationError = Type.verify(normalized)
  if (validationError !== null) {
    throw new Error(`Invalid ${requestType} request: ${validationError}`)
  }
  return Type.encode(normalized).finish()
}

export function decodeProtobufResponse(
  context: ProtobufRequestContext,
  bytes: Uint8Array,
  preserveWireKeys = false,
): unknown {
  const responseType = context.responseType
  if (responseType === null) {
    if (bytes.byteLength !== 0) {
      throw new Error('REST route returned a body without a protobuf response schema')
    }
    return undefined
  }

  const decoded = normalizePrekeyPublicKeys(
    normalizeDecodedMessage(resolveMessageType(responseType).decode(bytes)),
  )
  if (!isRecord(decoded)) throw new Error(`Invalid ${responseType} protobuf response`)
  const appValue = context.responseShape === 'items' ? decoded['items'] : decoded
  const normalizedValue = normalizeBotMessageDeletion(responseType, appValue)
  return preserveWireKeys ? decamelizeKeys(normalizedValue) : normalizedValue
}

/** Decodes a request for in-browser API harnesses using the same route schema. */
export function decodeProtobufRequest(context: ProtobufRequestContext, bytes: Uint8Array): unknown {
  const requestType = context.route?.request
  if (requestType === null || requestType === undefined) return undefined
  const decoded = normalizePrekeyPublicKeys(
    normalizeDecodedMessage(resolveMessageType(requestType).decode(bytes)),
  )
  return unwrapItemsWrappers(decamelizeKeys(decoded))
}

/** Encodes a logical handler response for first-party API harnesses. */
export function encodeProtobufResponse(context: ProtobufRequestContext, value: unknown): Uint8Array {
  if (context.responseType === null) return new Uint8Array()
  const Type = resolveMessageType(context.responseType)
  let logicalValue = value
  if (context.responseShape === 'items') {
    if (!Array.isArray(value)) throw new Error(`${context.responseType} test response must be an array`)
    logicalValue = { items: value }
  }
  if (!isRecord(logicalValue)) throw new Error(`${context.responseType} test response must be an object`)
  const normalized = normalizeJsonForProtobuf(logicalValue) as Record<string, unknown>
  const fieldNames = messageFieldNames(Type)
  for (const fieldName of Object.keys(normalized)) {
    if (!fieldNames.has(fieldName)) {
      throw new Error(`Unknown field "${fieldName}" for protobuf response ${context.responseType}`)
    }
  }
  const validationError = Type.verify(normalized)
  if (validationError !== null) {
    throw new Error(`Invalid ${context.responseType} test response: ${validationError}`)
  }
  return Type.encode(normalized).finish()
}

export function encodeProtobufError(value: Record<string, unknown>): Uint8Array {
  return resolveMessageType('ErrorResponse')
    .encode(normalizeJsonForProtobuf(value) as Record<string, unknown>)
    .finish()
}

export function decodeProtobufError(bytes: Uint8Array): unknown {
  const decoded = normalizeDecodedMessage(resolveMessageType('ErrorResponse').decode(bytes))
  if (isRecord(decoded) && isRecord(decoded['details'])) {
    decoded['details'] = decamelizeKeys(decoded['details'])
  }
  return decoded
}

function resolveMessageType(name: string): ProtoMessageType {
  const separator = name.indexOf('.')
  const namespace = separator < 0 ? 'rest' : name.slice(0, separator)
  const messageName = separator < 0 ? name : name.slice(separator + 1)
  const Type = ROOTS[namespace]?.[messageName]
  if (Type === undefined || typeof Type !== 'function') {
    throw new Error(`Unknown protobuf message type: ${name}`)
  }
  return Type as unknown as ProtoMessageType
}

function normalizeRequestBody(body: unknown, requestType: string): Record<string, unknown> {
  if (body === undefined || body === null) return {}
  if (!isRecord(body)) throw new Error(`${requestType} request body must be an object`)

  const normalized: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(body)) {
    const protoKey = key === 'pub' ? 'publicKey' : snakeToCamel(key)
    let protoValue = normalizeNestedRequestValue(value)
    if (ARRAY_WRAPPERS[requestType]?.includes(protoKey) && Array.isArray(protoValue)) {
      protoValue = { items: protoValue }
    }
    normalized[protoKey] = protoValue
  }
  return normalized
}

function normalizeNestedRequestValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalizeNestedRequestValue)
  if (!isRecord(value)) return value

  const normalized: Record<string, unknown> = {}
  for (const [key, nestedValue] of Object.entries(value)) {
    const protoKey = key === 'pub' ? 'publicKey' : snakeToCamel(key)
    normalized[protoKey] = normalizeNestedRequestValue(nestedValue)
  }
  return normalized
}

function normalizeJsonForProtobuf(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalizeJsonForProtobuf)
  if (!isRecord(value)) return value

  const normalized: Record<string, unknown> = {}
  for (const [key, nestedValue] of Object.entries(value)) {
    const protoKey = key === 'pub' ? 'publicKey' : snakeToCamel(key)
    normalized[protoKey] = normalizeJsonForProtobuf(nestedValue)
  }
  return normalized
}

function unwrapItemsWrappers(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(unwrapItemsWrappers)
  if (!isRecord(value)) return value

  const normalized: Record<string, unknown> = {}
  for (const [key, nestedValue] of Object.entries(value)) {
    const unwrapped = unwrapItemsWrappers(nestedValue)
    if (isRecord(unwrapped) && Object.keys(unwrapped).length === 1 && Array.isArray(unwrapped['items'])) {
      normalized[key] = unwrapped['items']
    } else {
      normalized[key] = unwrapped
    }
  }
  return normalized
}

function normalizeDecodedMessage(message: unknown): unknown {
  if (Array.isArray(message)) return message.map(normalizeDecodedMessage)
  if (!isRecord(message)) return message

  const prototype = Object.getPrototypeOf(message) as Record<string, unknown> | null
  const constructor = prototype?.['constructor'] as Partial<ProtoMessageType> | undefined
  if (constructor === undefined || typeof constructor.toObject !== 'function') {
    return normalizePlainObject(message)
  }

  const result = constructor.toObject(message, {
    defaults: true,
    arrays: true,
    objects: true,
    longs: Number,
  })

  // Re-normalize nested messages so absent proto3 optional fields become null,
  // but keep the already-converted values from toObject for scalars such as
  // Long: recursively treating a Long as a plain record would leak {low, high}.
  for (const key of Object.keys(result)) {
    const sourceValue = message[key]
    if (isProtobufMessage(sourceValue)) {
      result[key] = normalizeDecodedMessage(sourceValue)
    } else if (Array.isArray(sourceValue) && sourceValue.some(isProtobufMessage)) {
      result[key] = sourceValue.map((item) =>
        isProtobufMessage(item) ? normalizeDecodedMessage(item) : item,
      )
    }
  }

  if (prototype !== null) {
    for (const key of Object.keys(prototype)) {
      if (
        key.startsWith('_') ||
        typeof prototype[key] === 'function' ||
        prototype[key] !== null ||
        Object.hasOwn(message, key) ||
        Object.hasOwn(result, key)
      ) {
        continue
      }
      result[key] = null
    }
  }

  return result
}

function normalizePlainObject(value: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {}
  for (const [key, nestedValue] of Object.entries(value)) {
    if (key.startsWith('_') || key === '$unknowns') continue
    result[key] = normalizeDecodedMessage(nestedValue)
  }
  return result
}

function isProtobufMessage(value: unknown): value is Record<string, unknown> {
  if (!isRecord(value)) return false
  const prototype = Object.getPrototypeOf(value) as Record<string, unknown> | null
  const constructor = prototype?.['constructor'] as Partial<ProtoMessageType> | undefined
  return constructor !== undefined && typeof constructor.toObject === 'function'
}

function normalizePrekeyPublicKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalizePrekeyPublicKeys)
  if (!isRecord(value)) return value

  const normalized: Record<string, unknown> = {}
  for (const [key, nestedValue] of Object.entries(value)) {
    normalized[key] = normalizePrekeyPublicKeys(nestedValue)
  }

  // PrekeyRef and SignedPrekeyRef use `pub` in the existing account/WASM
  // contract. Other messages, notably VapidResponse, must retain `publicKey`.
  if (Object.hasOwn(normalized, 'id') && Object.hasOwn(normalized, 'publicKey')) {
    normalized['pub'] = normalized['publicKey']
    delete normalized['publicKey']
  }
  return normalized
}

function normalizeBotMessageDeletion(responseType: string, value: unknown): unknown {
  if (responseType === 'community.BotMessage') {
    return normalizeBotMessage(value)
  }
  if (responseType === 'community.BotMessagesResponse' && Array.isArray(value)) {
    return value.map(normalizeBotMessage)
  }
  return value
}

function normalizeBotMessage(value: unknown): unknown {
  if (!isRecord(value)) return value
  // The server's `is_deleted` is an optional deletion timestamp. The app's
  // public BotMessage model exposes the semantic flag as a boolean.
  return { ...value, isDeleted: value['isDeleted'] !== null }
}

function decamelizeKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(decamelizeKeys)
  if (!isRecord(value)) return value

  const result: Record<string, unknown> = {}
  for (const [key, nestedValue] of Object.entries(value)) {
    const wireKey = key === 'pub' ? key : key.replace(/[A-Z]/gu, (character) => `_${character.toLowerCase()}`)
    result[wireKey] = decamelizeKeys(nestedValue)
  }
  return result
}

function messageFieldNames(Type: ProtoMessageType): Set<string> {
  const prototype = Type as unknown as { prototype: Record<string, unknown> }
  return new Set(
    Object.keys(prototype.prototype).filter(
      (key) => !key.startsWith('_') && typeof prototype.prototype[key] !== 'function',
    ),
  )
}

function parseUrl(url: string, base: string): URL | null {
  try {
    return new URL(url, new URL(base, 'https://friendshub.invalid'))
  } catch {
    return null
  }
}

function matchesPath(template: string, path: string): boolean {
  const templateParts = template.split('/').filter(Boolean)
  const pathParts = path.split('/').filter(Boolean)
  return (
    templateParts.length === pathParts.length &&
    templateParts.every((part, index) => part.startsWith('{') || part === pathParts[index])
  )
}

function staticSegmentCount(path: string): number {
  return path.split('/').filter((part) => part.length > 0 && !part.startsWith('{')).length
}

function isRawAvatarDownload(method: string, path: string): boolean {
  if (method !== 'GET' && method !== 'HEAD') return false
  return /^\/avatars\/[^/]+$/u.test(path) || /^\/conversations\/[^/]+\/avatar$/u.test(path)
}

function snakeToCamel(key: string): string {
  return key.replace(/_([a-z0-9])/gu, (_match, character: string) => character.toUpperCase())
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
