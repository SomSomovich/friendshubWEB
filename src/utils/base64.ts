import { bytesToHex, hexToBytes } from './hex'

/** Encodes ciphertext bytes for the REST API's base64 string fields. */
export function bytesToBase64(bytes: Uint8Array): string {
  let binary = ''
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000))
  }
  return btoa(binary)
}

/** Decodes a standard base64 value, rejecting malformed input. */
export function base64ToBytes(value: string): Uint8Array {
  const binary = atob(value)
  return Uint8Array.from(binary, (character) => character.charCodeAt(0))
}

export function base64ToHex(value: string): string {
  return bytesToHex(base64ToBytes(value))
}

export function hexToBase64(value: string): string {
  return bytesToBase64(hexToBytes(value))
}
