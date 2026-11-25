# Flare Core HarmonyOS Cangjie SDK

This package is a typed adapter over `flare-im-core-engine/bindings/c`.

- Status: `contract-synced`
- Async model: native async result
- FFI contract: `flare-im-core-ffi/v2`

Do not add IM business logic here. Add behavior to `flare-im-core-sdk`, expose it through `bindings/c`, then update `sdk-spec/manifest.json`.
