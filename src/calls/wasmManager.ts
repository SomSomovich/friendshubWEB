import type { BrowserCallManager, BrowserRtcManager } from '../wasm/core/index'
import { loadCoreWasm } from '../wasm/core/index'
import { getAccountProfile } from '../api/profile'
import { getIceServersFor } from './iceServers'
import type { CallStatus } from '../api/webrtc'
import type { CallPayload } from '../crypto/payloads'
import { i18n } from '../i18n'
import { useCallStore, type CallUiState } from '../state/callStore'
import type { Account } from '../types'
import { nowSeconds } from '../utils/time'
import { hasFinishedIncomingCall, recordFinishedIncomingCall } from './incomingHistory'
import { notifyCall } from './notify'
import { recordFinishedCall } from './recorder'
import { startRingtone, type Ringtone } from './ringtone'
import { NoConnectionError, NoPeerDeviceError, sendCallSignal, type OutgoingSignal } from './signal'
import type { CallDirection, CallPhase } from './types'

/** The snake_case descriptor exported by `BrowserCallManager`. */
type CallDescriptor = {
  call_id: string
  peer_account_id: string
  conversation_id: string | null
  direction: CallDirection
  phase: 'outgoing' | 'incoming' | 'active'
  with_video: boolean
  started_at: number
  connected: boolean
  connected_at: number | null
  failed: boolean
  pending_offer_sdp: string | null
}

type WasmCallManager = BrowserCallManager
type WasmRtcManager = BrowserRtcManager

export type WasmStartCallInput = {
  peerAccountId: string
  peerName: string | null
  conversationId?: string | null
  withVideo: boolean
}

/**
 * The call actions consumed by the existing WEB call UI and event bridge.
 * MediaStream and RTC resources stay owned by the Rust browser binding.
 */
export type WasmCallController = {
  startCall: (input: WasmStartCallInput) => Promise<string | null>
  acceptCall: () => Promise<void>
  declineCall: () => void
  hangUp: () => void
  setVideoEnabled: (enabled: boolean) => boolean
  switchCamera: () => Promise<void>
  toggleSpeaker: () => void
  handleSignal: (
    senderAccountId: string,
    conversationId: string | null,
    payload: CallPayload | null,
  ) => Promise<boolean>
  /** Ends a call as failed when the push transport is lost. */
  transportLost: () => void
  /** Releases the Rust managers; any active call is ended through its callback. */
  dispose: () => void
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function parseDescriptor(value: unknown): CallDescriptor | null {
  if (!isRecord(value)) return null
  const direction = value['direction']
  const phase = value['phase']
  if (
    typeof value['call_id'] !== 'string' ||
    value['call_id'].length === 0 ||
    typeof value['peer_account_id'] !== 'string' ||
    value['peer_account_id'].length === 0 ||
    (direction !== 'incoming' && direction !== 'outgoing') ||
    (phase !== 'incoming' && phase !== 'outgoing' && phase !== 'active') ||
    typeof value['with_video'] !== 'boolean' ||
    typeof value['started_at'] !== 'number' ||
    !Number.isFinite(value['started_at'])
  ) {
    return null
  }

  return {
    call_id: value['call_id'],
    peer_account_id: value['peer_account_id'],
    conversation_id: typeof value['conversation_id'] === 'string' ? value['conversation_id'] : null,
    direction,
    phase,
    with_video: value['with_video'],
    started_at: value['started_at'],
    connected: value['connected'] === true,
    connected_at:
      typeof value['connected_at'] === 'number' && Number.isFinite(value['connected_at'])
        ? value['connected_at']
        : null,
    failed: value['failed'] === true,
    pending_offer_sdp:
      typeof value['pending_offer_sdp'] === 'string' ? value['pending_offer_sdp'] : null,
  }
}

function toCallPhase(phase: CallDescriptor['phase']): CallPhase {
  return phase
}

function toCallStatus(value: unknown): CallStatus | null {
  return value === 'completed' ||
    value === 'missed' ||
    value === 'rejected' ||
    value === 'cancelled' ||
    value === 'failed'
    ? value
    : null
}

function toOutgoingSignal(payload: unknown): { callId: string; signal: OutgoingSignal } | null {
  if (!isRecord(payload) || typeof payload['call_id'] !== 'string') return null
  const kind = payload['kind']
  if (kind === 'offer' || kind === 'answer') {
    return typeof payload['sdp'] === 'string'
      ? { callId: payload['call_id'], signal: { kind, sdp: payload['sdp'] } }
      : null
  }
  if (kind === 'ice') {
    return isRecord(payload['candidate']) && typeof payload['candidate']['candidate'] === 'string'
      ? { callId: payload['call_id'], signal: { kind, candidate: payload['candidate'] as RTCIceCandidateInit } }
      : null
  }
  if (kind === 'hangup') return { callId: payload['call_id'], signal: { kind } }
  if (kind === 'reject') {
    return {
      callId: payload['call_id'],
      signal: {
        kind,
        ...(typeof payload['reason'] === 'string' ? { reason: payload['reason'] } : {}),
      },
    }
  }
  return null
}

function errorMessage(error: unknown, call: CallDescriptor): string {
  if (error instanceof NoPeerDeviceError) return i18n.t('call.noDevice')
  if (error instanceof NoConnectionError) return i18n.t('call.noConnection')

  const errorName = isRecord(error) && typeof error['name'] === 'string' ? error['name'] : ''
  const message = error instanceof Error ? error.message : String(error ?? '')
  if (/has no device to signal/i.test(message)) return i18n.t('call.noDevice')
  if (/no open connection to signal/i.test(message)) return i18n.t('call.noConnection')
  if (
    errorName === 'NotAllowedError' ||
    errorName === 'NotFoundError' ||
    errorName === 'NotReadableError' ||
    /getUserMedia|permission|microphone|camera/i.test(message)
  ) {
    return i18n.t('call.mediaError')
  }
  if (/ice.servers|ice_servers|get_ice_servers/i.test(message)) return i18n.t('call.iceError')
  if (call.direction === 'incoming' && call.phase === 'active') return i18n.t('call.answerFailed')
  if (call.direction === 'outgoing' && call.phase === 'outgoing') return i18n.t('call.startFailed')
  return i18n.t('call.connectionFailed')
}

function isMediaStream(value: unknown): value is MediaStream {
  return typeof MediaStream !== 'undefined' && value instanceof MediaStream
}

/**
 * Creates the WEB bridge for the core WASM call and RTC managers.
 *
 * Core owns ICE API access, push transport, peer connections, and captured
 * stream lifetime. WEB retains pairwise E2EE, call history/UI, profile lookup,
 * and ringtone behavior.
 */
export async function createWasmCallManager(account: Account): Promise<WasmCallController> {
  const core = await loadCoreWasm()
  const rtc: WasmRtcManager = new core.BrowserRtcManager()
  const controllerRef: { current: WasmCallManager | null } = { current: null }
  const ringing = new Map<string, Ringtone>()
  const peerNames = new Map<string, string | null>()
  const cameraOff = new Map<string, boolean>()
  const forcedEndStatuses = new Map<string, CallStatus>()
  const speakerOn = new Map<string, boolean>()
  const reportedIceFailures = new Set<string>()
  const endedCallIds = new Set<string>()
  let disposed = false

  const activeDescriptor = (): CallDescriptor | null => {
    const currentController = controllerRef.current
    return currentController === null ? null : parseDescriptor(currentController.active_call())
  }

  const updateFromDescriptor = (
    call: CallDescriptor,
    patch: Partial<CallUiState> = {},
    initialize = false,
  ): boolean => {
    const current = useCallStore.getState()
    if (current.callId !== null && current.callId !== call.call_id) return false
    const currentCall = current.callId === call.call_id
    const currentSpeakerOn = speakerOn.get(call.call_id) ?? (currentCall ? current.speakerOn : call.with_video)
    const currentCameraOff = cameraOff.get(call.call_id) ?? (currentCall ? current.cameraOff : false)
    useCallStore.getState().update({
      phase: toCallPhase(call.phase),
      callId: call.call_id,
      peerAccountId: call.peer_account_id,
      peerName: currentCall ? current.peerName : peerNames.get(call.peer_account_id) ?? null,
      withVideo: call.with_video,
      direction: call.direction,
      connectedAt: call.connected_at,
      speakerOn: currentSpeakerOn,
      cameraOff: currentCameraOff,
      hasRemoteVideo: currentCall ? current.hasRemoteVideo : false,
      ...(initialize ? { error: null } : {}),
      ...patch,
    })
    return true
  }

  const stopRinging = (callId: string): void => {
    ringing.get(callId)?.stop()
    ringing.delete(callId)
  }

  const handleEnded = (rawCall: unknown, rawStatus: unknown): void => {
    const call = parseDescriptor(rawCall)
    if (call === null) return
    if (endedCallIds.has(call.call_id)) return
    endedCallIds.add(call.call_id)
    while (endedCallIds.size > 512) {
      const oldestCallId = endedCallIds.values().next().value
      if (oldestCallId === undefined) break
      endedCallIds.delete(oldestCallId)
    }

    const status = forcedEndStatuses.get(call.call_id) ?? toCallStatus(rawStatus)
    forcedEndStatuses.delete(call.call_id)
    reportedIceFailures.delete(call.call_id)
    stopRinging(call.call_id)
    cameraOff.delete(call.call_id)
    speakerOn.delete(call.call_id)
    peerNames.delete(call.peer_account_id)

    if (useCallStore.getState().callId === call.call_id) {
      useCallStore.getState().reset()
    }

    if (call.direction === 'incoming') {
      void recordFinishedIncomingCall(account.id, call.call_id).catch((error: unknown) => {
        console.warn('[calls] finished incoming call could not be saved', error)
      })
    }
    if (status !== null) {
      void recordFinishedCall({
        account,
        peerAccountId: call.peer_account_id,
        direction: call.direction,
        status,
        startedAt: call.started_at,
      })
    }
  }

  const controller: WasmCallManager = new core.BrowserCallManager(
    rtc,
    async () => {
      try {
        return { iceServers: await getIceServersFor(account) }
      } catch (cause) {
        throw new Error('get_ice_servers failed', { cause })
      }
    },
    async (request: unknown) => {
      if (!isRecord(request) || typeof request['peer_account_id'] !== 'string') {
        throw new TypeError('The core call manager produced an invalid signal request')
      }
      const outgoing = toOutgoingSignal(request['payload'])
      if (outgoing === null) throw new TypeError('The core call manager produced an invalid signal payload')
      const conversationId = typeof request['conversation_id'] === 'string' ? request['conversation_id'] : null
      await sendCallSignal(account, request['peer_account_id'], conversationId, outgoing.callId, outgoing.signal)
    },
  )
  controllerRef.current = controller

  controller.set_finished_incoming_check((callId: unknown) => {
    if (typeof callId !== 'string' || callId.length === 0) return false
    return hasFinishedIncomingCall(account.id, callId)
  })
  controller.set_on_outgoing_call((rawCall: unknown) => {
    const call = parseDescriptor(rawCall)
    if (call === null || !updateFromDescriptor(call, {}, true)) return
    cameraOff.set(call.call_id, false)
    speakerOn.set(call.call_id, call.with_video)
  })
  controller.set_on_incoming_call((rawCall: unknown) => {
    const call = parseDescriptor(rawCall)
    if (call === null || !updateFromDescriptor(call, {}, true)) return
    cameraOff.set(call.call_id, false)
    speakerOn.set(call.call_id, call.with_video)
    ringing.set(call.call_id, startRingtone())
    void getAccountProfile(account, call.peer_account_id)
      .then((profile) => {
        if (activeDescriptor()?.call_id !== call.call_id) return
        peerNames.set(call.peer_account_id, profile.username)
        if (useCallStore.getState().callId === call.call_id) {
          useCallStore.getState().update({ peerName: profile.username })
        }
      })
      .catch((error: unknown) => {
        console.warn('[calls] the caller profile could not be read', error)
      })
  })
  controller.set_on_phase_changed((rawCall: unknown, previousPhase: unknown) => {
    const call = parseDescriptor(rawCall)
    if (call === null) return
    updateFromDescriptor(call)
    if (previousPhase === 'incoming' && call.phase !== 'incoming') stopRinging(call.call_id)
  })
  controller.set_on_call_connected((rawCall: unknown) => {
    const call = parseDescriptor(rawCall)
    if (call !== null) updateFromDescriptor(call, { connectedAt: call.connected_at ?? nowSeconds() })
  })
  controller.set_on_local_stream((callId: unknown, rawStream: unknown) => {
    if (typeof callId !== 'string' || !isMediaStream(rawStream)) return
    const call = activeDescriptor()
    if (call?.call_id !== callId) return
    const off = cameraOff.get(callId) ?? false
    if (off) rtc.set_video_enabled(callId, false)
    updateFromDescriptor(call, { localStream: rawStream })
  })
  controller.set_on_remote_stream((callId: unknown, rawStream: unknown) => {
    if (typeof callId !== 'string' || !isMediaStream(rawStream)) return
    const call = activeDescriptor()
    if (call?.call_id === callId) updateFromDescriptor(call, { remoteStream: rawStream })
  })
  controller.set_on_remote_video((callId: unknown) => {
    if (typeof callId !== 'string') return
    const call = activeDescriptor()
    if (call?.call_id === callId) updateFromDescriptor(call, { hasRemoteVideo: true })
  })
  controller.set_on_call_failed((rawCall: unknown, error: unknown) => {
    const call = parseDescriptor(rawCall)
    if (call === null) return
    const message = errorMessage(error, call)
    if (updateFromDescriptor(call, { error: message })) notifyCall('error', message)
  })
  controller.set_on_call_rejected((rawCall: unknown) => {
    const call = parseDescriptor(rawCall)
    if (call?.direction === 'outgoing') notifyCall('info', i18n.t('call.rejected'))
  })
  controller.set_on_signal_failed((callId: unknown, kind: unknown, error: unknown) => {
    if (typeof callId !== 'string' || callId.length === 0) return
    console.warn(`[calls] core could not send the ${String(kind)} call signal`, error)
    if (kind !== 'ice' || reportedIceFailures.has(callId)) return

    const call = activeDescriptor()
    if (call?.call_id !== callId) return
    reportedIceFailures.add(callId)
    notifyCall('error', errorMessage(error, call))
  })
  controller.set_on_call_ended(handleEnded)

  return {
    async startCall(input) {
      if (activeDescriptor() !== null) {
        notifyCall('info', i18n.t('call.busy'))
        return null
      }
      peerNames.set(input.peerAccountId, input.peerName)
      try {
        return await controller.start_call(
          input.peerAccountId,
          input.conversationId ?? null,
          input.withVideo,
        )
      } catch (error) {
        // Setup failures are rendered by `set_on_call_failed`; this catch keeps
        // the UI action from producing an unhandled rejection.
        console.warn('[calls] the WASM call could not be started', error)
        return null
      }
    },
    async acceptCall() {
      stopRinging(activeDescriptor()?.call_id ?? '')
      try {
        await controller.accept_call()
      } catch (error) {
        console.warn('[calls] the WASM call could not be answered', error)
      }
    },
    declineCall() {
      try {
        controller.decline_call()
      } catch (error) {
        console.warn('[calls] the WASM call could not be declined', error)
      }
    },
    hangUp() {
      try {
        controller.hang_up()
      } catch (error) {
        console.warn('[calls] the WASM call could not be ended', error)
      }
    },
    setVideoEnabled(enabled) {
      const call = activeDescriptor()
      if (call === null || !call.with_video) return false
      cameraOff.set(call.call_id, !enabled)
      if (useCallStore.getState().callId === call.call_id) {
        useCallStore.getState().update({ cameraOff: !enabled })
      }
      try {
        controller.set_video_enabled(enabled)
      } catch (error) {
        // The user can toggle before media acquisition completes; the desired
        // state is applied when the manager reports its local stream.
        console.warn('[calls] the WASM camera toggle could not be applied yet', error)
      }
      return true
    },
    async switchCamera() {
      try {
        const switched = await controller.switch_camera()
        if (!switched) notifyCall('info', i18n.t('call.noOtherCamera'))
      } catch (error) {
        console.warn('[calls] the WASM camera could not be switched', error)
        notifyCall('error', i18n.t('call.cameraFailed'))
      }
    },
    toggleSpeaker() {
      const call = activeDescriptor()
      if (call === null) return
      const current = speakerOn.get(call.call_id) ?? call.with_video
      const next = !current
      speakerOn.set(call.call_id, next)
      if (useCallStore.getState().callId === call.call_id) {
        useCallStore.getState().update({ speakerOn: next })
      }
    },
    async handleSignal(senderAccountId, conversationId, payload) {
      if (payload === null) return false
      try {
        return await controller.handle_signal(senderAccountId, conversationId, payload)
      } catch (error) {
        console.warn('[calls] the WASM call signal could not be handled', error)
        return false
      }
    },
    transportLost() {
      const call = activeDescriptor()
      if (call === null) return
      forcedEndStatuses.set(call.call_id, 'failed')
      notifyCall('error', i18n.t('call.connection_lost'))
      controller.close()
      // `close()` emits the end callback synchronously in the binding. Keep a
      // defensive path in case a future binding changes that contract.
      if (forcedEndStatuses.has(call.call_id)) handleEnded(call, 'failed')
    },
    dispose() {
      if (disposed) return
      disposed = true
      // Dropping the call manager closes RTC and invokes `handleEnded`; only
      // then release the RTC wrapper itself.
      controller.free()
      rtc.free()
      for (const callId of ringing.keys()) stopRinging(callId)
    },
  }
}
