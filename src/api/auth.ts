import type { Account } from '../types'
import { callCoreApi } from './coreClient'

export type AccountAuth = Pick<Account, 'sessionToken' | 'deviceNumber'>

export type RegisterResult = {
  id: string
  userId: number
  fhNumber: string
  username: string
}

export type SessionResult = {
  kind: 'session'
  sessionToken: string
  expiresAt: number
}

export type TotpRequiredResult = {
  kind: 'totp_required'
  challengeToken: string
  expiresInSeconds: number
}

export type LoginResult = SessionResult | TotpRequiredResult

export type MeResponse = {
  id: string
  userId: number
  fhNumber: string
  username: string
  avatarUrl: string | null
  totpEnabled: boolean
  customStatusText: string | null
  customStatusEmoji: string | null
  customStatusExpiresAt: number | null
}

/** Passwords are 8..128 characters; anything else is rejected as `bad_request`. */
export function register(password: string): Promise<RegisterResult> {
  return callCoreApi<RegisterResult>('register', [{ password }])
}

/** Phase one. Any positive device routing number is accepted by the API. */
export function login(
  fhNumber: string,
  password: string,
  deviceNumber: number,
): Promise<LoginResult> {
  return callCoreApi<LoginResult>('login', [{
    fhNumber,
    password,
    deviceNumber,
  }])
}

/** Phase two: a TOTP code or a backup code, consuming the challenge. */
export function loginWithTotp(
  challengeToken: string,
  code: string,
  deviceNumber: number,
): Promise<SessionResult> {
  return callCoreApi<SessionResult>('loginWithTotp', [{
    challengeToken,
    code,
    deviceNumber,
  }])
}

export function logout(account: AccountAuth): Promise<void> {
  return callCoreApi<void>('logout', [], { account })
}

export function getMe(account: AccountAuth): Promise<MeResponse> {
  return callCoreApi<MeResponse>('getMe', [], { account })
}
