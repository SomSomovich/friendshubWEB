import { i18n } from '../i18n'
import { useCallStore } from '../state/callStore'
import type { Account } from '../types'
import { getCurrentWasmCallController, getWasmCallController } from './wasmController'
import { notifyCall } from './notify'

/** Inputs shared by the call buttons and the core browser call manager. */
export type StartCallInput = {
  peerAccountId: string
  /** Known from the open conversation or profile, when available. */
  peerName: string | null
  conversationId?: string | null
  withVideo: boolean
}

/** Starts a call through friendshub-core's browser RTC and push adapters. */
export async function startCall(account: Account, input: StartCallInput): Promise<void> {
  try {
    const controller = await getWasmCallController(account)
    await controller.startCall(input)
  } catch (error) {
    // There is no second RTC/network implementation to retry through. The
    // controller reports failures after creating a call; this covers failure
    // to load or construct the core manager itself.
    console.error('[calls] friendshub-core call manager could not start a call', error)
    notifyCall('error', i18n.t('call.startFailed'))
  }
}

/** Ends the active call through the account's core call manager. */
export function hangUp(): void {
  getCurrentWasmCallController()?.hangUp()
}

/** The browser audio-route control remains WEB-owned. */
export function toggleSpeaker(): void {
  getCurrentWasmCallController()?.toggleSpeaker()
}

/** Toggles the core-owned local camera tracks for the current call. */
export function toggleVideo(): void {
  const controller = getCurrentWasmCallController()
  if (controller === null) return
  controller.setVideoEnabled(useCallStore.getState().cameraOff)
}

/** Switches cameras through the core browser RTC manager. */
export async function switchCamera(): Promise<void> {
  await getCurrentWasmCallController()?.switchCamera()
}
