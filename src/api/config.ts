import { readEnvVar } from '../utils/env'

/** Shared REST API root used by named operations in friendshub-core. */
export const API_BASE_URL = readEnvVar(
  'VITE_API_BASE',
  'https://api-fh.somuch-system.ru/api/v1',
)
