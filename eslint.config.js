import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Generated code: `src/wasm/pkg` comes from wasm-pack (friendshub-wasm),
  // `src/wasm/core/friendshub_core_wasm*` from wasm-pack (friendshub-core),
  // `src/ws/proto` from pbjs/pbts (friendshub.proto), and `src/api/proto`
  // from pbjs/pbts (proto/rest/*.proto). Never lint generated output.
  globalIgnores([
    'dist',
    'src/wasm/pkg',
    'src/wasm/core/friendshub_core_wasm*',
    'src/ws/proto',
    'src/api/proto',
  ]),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
])
