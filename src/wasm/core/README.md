# friendshub-core browser binding

This directory is separate from `src/wasm/pkg`, which contains the existing
Signal crypto binding from `friendshub-wasm`.

The generated JavaScript glue, TypeScript declarations, package metadata, and
WASM binary are kept together in WEB so a standalone WEB checkout can build
and deploy without a sibling repository. From WEB, run:

```sh
node scripts/fetch-core-wasm.mjs
```

If `../friendshub-core/target/wasm-browser` exists, the script validates and
syncs that generated package. Build it first in the core checkout with
`./scripts/build.sh wasm`. If the core checkout is elsewhere, set
`FRIENDSHUB_CORE_WASM_PKG` to its generated package directory.

If the sibling core checkout is absent, the script validates and uses the
checked-in package in this directory, including the package version, WASM
header, and the hashes in `build-manifest.json`. A present but incomplete or
invalid source checkout is reported as an error instead of silently using a
stale package. After changing the core binding, rebuild and sync it, then
commit the generated glue, declarations, metadata, manifest, and binary
together.

Application code calls `loadCoreWasm()` when it first needs a core-owned REST,
push, or RTC operation. Importing this module itself stays lazy.
