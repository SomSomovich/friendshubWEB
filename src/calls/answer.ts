import { getCurrentWasmCallController } from './wasmController'

/** Accepts the incoming call currently owned by friendshub-core. */
export async function acceptCall(): Promise<void> {
  await getCurrentWasmCallController()?.acceptCall()
}

/** Declines the incoming call currently owned by friendshub-core. */
export function declineCall(): void {
  getCurrentWasmCallController()?.declineCall()
}
