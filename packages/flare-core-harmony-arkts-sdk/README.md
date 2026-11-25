# Flare Core HarmonyOS ArkTS SDK

This package is a typed adapter over `flare-im-core-engine/bindings/c`.

- Status: `contract-synced`
- Async model: Promise + typed event emitter
- FFI contract: `flare-im-core-ffi/v2`

Do not add IM business logic here. Add behavior to `flare-im-core-sdk`, expose it through `bindings/c`, then update `sdk-spec/manifest.json`.
