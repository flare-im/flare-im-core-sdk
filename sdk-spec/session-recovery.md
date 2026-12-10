# Session recovery

The authoritative behavior is documented in
[`flare-im-core-engine/bindings/contract/session-recovery.md`](../../flare-im-core-engine/bindings/contract/session-recovery.md).

Platform adapters must preserve the core's local session identity across transport
disconnects. They must not silently replace a runtime on an invocation timeout,
override false session predicates using cached connection events, or replay writes
whose completion is unknown. Regenerate and ship the WASM glue and binary together
with the TypeScript adapter. The adapter passes a cancellation promise to
`invoke` so a deadline ends only that local waiter. Other invocations remain
eligible to run while the waiter settles.

Applications should use connection state for network readiness and session state
for local API availability. A transport handshake (HTTP 101) is not evidence that
the current SDK instance has an authenticated session. Only explicit lifecycle
actions may dispose and recreate an instance.
