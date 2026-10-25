import packageJson from '../package.json'

/**
 * What the About section reports.
 *
 * The version is read from `package.json` rather than written down a second
 * time: a release bumps one file, and a hardcoded copy here would quietly drift
 * out of step with it.
 */
export const APP_VERSION: string = packageJson.version

export const REPOSITORY_URL = 'https://github.com/SomSomovich/friendshubWEB'
export const NATIVE_CLIENT_RELEASES_URL = 'https://github.com/SomSomovich/friendshub-apps/releases'

/** The native client and browser binding are built from the shared core repo. */
export const CRYPTO_MODULE_URL = 'https://github.com/SomSomovich/friendshub-core'
