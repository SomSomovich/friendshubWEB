import { readEnvVar } from '../utils/env'

/** WebSocket endpoint supplied by deployment configuration. */
export const WS_URL = readEnvVar('VITE_WS_URL', 'wss://api-fh.somuch-system.ru/ws')
