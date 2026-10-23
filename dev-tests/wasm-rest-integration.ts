/**
 * Local browser-only integration check. It initializes the checked-in core
 * binding, then stubs fetch so no API or storage request leaves the browser.
 * Open /dev-tests/wasm-rest-integration.html from `npm run dev`.
 */
import { answerBotCallbackQuery } from '../src/api/botApi'
import { login } from '../src/api/auth'
import { callCoreApi } from '../src/api/coreClient'
import { loadCoreWasm } from '../src/wasm/core/index'
import { fh } from '../src/api/proto/rest.js'

type CapturedRequest = {
  url: string
  method: string
  headers: Headers
  body: string
}

const result = document.querySelector<HTMLPreElement>('#result')
if (result === null) throw new Error('missing result element')

const checks: string[] = []
const requests: CapturedRequest[] = []
let failNextRequest = false

const mockFetch: typeof window.fetch = async (input, init): Promise<Response> => {
  const request = input instanceof Request ? input : new Request(input, init)
  requests.push({
    url: request.url,
    method: request.method,
    headers: new Headers(request.headers),
    body: await request.clone().text(),
  })

  if (failNextRequest) {
    failNextRequest = false
    throw new TypeError('synthetic network failure after request dispatch')
  }

  if (request.url.endsWith('/api/v1/login')) {
    return new Response(fh.rest.identity.LoginResponse.encode({
      kind: 'totp_required',
      challengeToken: 'local-challenge',
      expiresInSeconds: 300,
    }).finish(), {
      status: 200,
      headers: { 'Content-Type': 'application/x-protobuf' },
    })
  }

  return new Response(null, { status: 204 })
}

function check(condition: boolean, label: string): void {
  if (!condition) throw new Error(`FAIL ${label}`)
  checks.push(`PASS ${label}`)
}

function lastRequest(): CapturedRequest {
  const value = requests.at(-1)
  if (value === undefined) throw new Error('no browser request was captured')
  return value
}

async function run(): Promise<void> {
  await loadCoreWasm()
  window.fetch = mockFetch

  await callCoreApi<void>('logout', [], { token: 'session-secret', deviceNumber: 17 })
  const logout = lastRequest()
  check(requests.length === 1, 'protobuf logout request is sent once through core WASM')
  check(logout.url.endsWith('/api/v1/logout'), 'core WASM targets the first-party REST route')
  check(logout.headers.get('Authorization') === 'Bearer session-secret', 'core WASM forwards session authorization')
  check(logout.headers.get('X-Device-Number') === '17', 'core WASM forwards the session device number')
  check(logout.headers.get('Accept')?.includes('application/x-protobuf') === true, 'core WASM requests protobuf')

  await login('FH-TEST-1', 'dummy-password', 17)
  const loginRequest = lastRequest()
  check(loginRequest.headers.get('Content-Type') === 'application/x-protobuf', 'core WASM encodes a typed request as protobuf')
  check(loginRequest.body.length > 0, 'protobuf request body contains encoded data')

  await answerBotCallbackQuery('bot-secret', {
    callbackQueryId: 'callback-1',
    accountId: 'account-1',
    messageId: 'message-1',
  })
  const botAnswer = lastRequest()
  check(botAnswer.url.endsWith('/api/bot/v1/answerCallbackQuery'), 'bot callback answer uses the named first-party route')
  check(botAnswer.headers.get('Authorization') === 'Bearer bot-secret', 'bot token is attached to its callback answer')
  check(botAnswer.headers.get('X-Device-Number') === null, 'bot callback answer omits session device routing')

  await callCoreApi<Uint8Array>('getAvatarImage', [{ url: 'https://storage.invalid/signed-object' }], {
    token: 'session-secret',
    responseType: 'bytes',
  })
  const signedUrl = lastRequest()
  check(signedUrl.url === 'https://storage.invalid/signed-object', 'absolute signed storage URL is preserved')
  check(signedUrl.headers.get('Authorization') === null, 'session authorization is omitted from absolute storage URLs')

  const beforeUnsupportedOperation = requests.length
  let unsupportedRejected = false
  try {
    await callCoreApi('unregisteredOperation')
  } catch {
    unsupportedRejected = true
  }
  check(unsupportedRejected, 'unsupported core operation is rejected')
  check(requests.length === beforeUnsupportedOperation, 'unsupported operation makes no TypeScript network request')

  const beforeFailedMutation = requests.length
  failNextRequest = true
  let rejected = false
  try {
    await callCoreApi<void>('logout', [], { token: 'session-secret', deviceNumber: 17 })
  } catch {
    rejected = true
  }
  check(rejected, 'a dispatched WASM network failure is surfaced to the caller')
  check(requests.length === beforeFailedMutation + 1, 'a dispatched core mutation is never replayed through TypeScript')

  result.textContent = checks.join('\n')
}

void run().catch((error: unknown) => {
  result.textContent = `${checks.join('\n')}\n${error instanceof Error ? error.stack ?? error.message : String(error)}`
  console.error(error)
})
