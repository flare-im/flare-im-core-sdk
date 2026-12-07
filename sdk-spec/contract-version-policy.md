# Contract Version Policy

This policy defines how Flare client SDK contracts move together without hiding
breaking changes behind platform adapters.

## Version Sources

| Layer | Current source | Current value | Compatibility rule |
|-------|----------------|---------------|--------------------|
| Shared model proto | `../flare-im-core-protocol-grpc/crates/flare-proto/Cargo.toml` | `1.0.0` | Breaking shared model/wire changes require a major version bump or a new `*.vN` proto package before public release. |
| gRPC service proto | `../flare-im-core-protocol-grpc/Cargo.toml` | `1.0.0` | Breaking request/response or service ownership changes require a major bump. |
| Native FFI contract | `sdk-spec/manifest.json#ffiContractVersion`, `sdk-spec/native/c_abi.json#contract`, generated platform constants | `flare-im-core-ffi/v8` | Must be identical across the manifest, generated client spec, native C ABI metadata, and every generated platform package. Any incompatible C ABI, event code, operation id, callback shape, handle policy, or JSON dispatch encoding change requires `vN+1`. |
| Platform SDK API | `sdk-spec/manifest.json#apiVersion` | `8.0.0` | Semver for the platform SDK contract overlay. Additive modules/models/events are minor bumps before 1.0; breaking platform API or DTO shape changes are minor bumps while pre-1.0 and major bumps after 1.0. |
| Published package semver | Per package manifest when present | TypeScript `1.0.0`, Flutter `1.0.0` | Package versions may lag the spec while packages are private or unpublished, but must be valid semver and must not claim a newer major contract than `apiVersion`. Release notes must state the sdk-spec `apiVersion` and `ffiContractVersion` they implement. |

Android and Apple source packages currently do not publish independent semver in
their package manifests. Their generated `SdkContract` constants are the
authoritative compatibility signal until those packages are prepared for external
distribution.

## FFI v8 notification reads

- `notification.get_settings` and `notification.alert_preferences` return an optional value with its completed local freshness checkpoint.
- Subscribe to `notification.settings_updated` for the first confirmed local snapshot or a newer setting.
- The Core engine persists the checkpoint in an account-scoped notification projection.

## FFI v7 operation IDs

- `message.search_by_query` accepts the same query for both conversation and account scope.
- `conversation.get_or_create` and `conversation.get_or_create_group_by_user_ids` ensure a conversation and return its projection.

## FFI v6 wire changes

- Conversation and message lookups return a named result with synchronization
  freshness, including when the record is missing. List and unread responses
  expose the synchronization checkpoint for their scope.

## FFI v5 wire changes

- Core application-card content uses the generic `app_card` envelope. The five business-specific content variants and draft operations are provided by the IM extension contract.

## FFI v4 wire changes

- Generic application cards use the `app_card` message content discriminator. The payload and all envelope fields, including actions, survive native and Web binding round trips.
- The platform-posted plugin card discriminator and the protobuf oneof tag retain their existing semantics.

## FFI v3 wire changes

- `media.cache_remote` and `media.cache_stats` return the camelCase field names declared in the media models.
- `message.get_raw` returns a response object containing `message`, which is null when the local message is missing.
- The JSON session and diagnostics routes match the native adapters. `userId` is empty when no account is active and `dataRoot` is empty when no root is available.

## Bump Rules

- Bump `ffiContractVersion` when a platform adapter compiled against the old
  native contract could call the wrong C symbol, send an incompatible JSON shape,
  decode an event code incorrectly, or mishandle ownership/lifetime.
- Bump `apiVersion` when platform SDK consumers see a changed public API,
  request/response DTO shape, event/listener contract, stable error code, or
  generated module surface.
- Bump protocol crate versions when `flare-im-core-protocol-grpc-types` or `flare-im-core-protocol-grpc` changes
  wire compatibility, service ownership, or required fields. Proto package names
  already use `v1`; a future public breaking line should introduce `v2` packages
  instead of mutating `v1` in place.
- Never use `metadata` to smuggle a stable semantic change without updating the
  typed model/spec version that owns it.

## Release Gate

Before a client SDK release:

1. `sdk-spec/manifest.json#ffiContractVersion`,
   `sdk-spec/generated/client_spec.json#ffiContractVersion`,
   `sdk-spec/native/c_abi.json#contract`, and generated platform constants must
   match exactly.
2. `sdk-spec/manifest.json#apiVersion` and
   `sdk-spec/generated/client_spec.json#apiVersion` must match exactly.
3. Platform package versions that exist must be valid semver and must not claim
   a major version newer than `sdk-spec` `apiVersion`.
4. Release notes must list: `flare-im-core-protocol-grpc-types` version, `flare-im-core-protocol-grpc` version,
   `apiVersion`, `ffiContractVersion`, and supported platform package versions.
