# Client Network Changes

Platform SDKs report network reachability and foreground/background changes to the
core; the core's link supervisor alone decides whether and how to reconnect. Apps do
not wire this themselves: each platform package installs its platform lifecycle when
`client.init` runs (tests can turn it off with the platform's init option).

```ts
await client.connection.notifyNetworkChange({
  available: true,
  interface: "wifi",
  fingerprintHint: "wifi",
  reason: "connection_change",
})

await client.lifecycle.setAppState({ appState: "background" })
```

The SDK operations are `connection.notify_network_change` and
`lifecycle.set_app_state`.

- `available: false` suspends the link (`waitingForNetwork`); the next available
  report resumes it.
- `interface` is a typed `NetworkInterfaceKind` value: `unknown`, `wifi`,
  `cellular`, `ethernet`, or `other`. Platform-specific raw interface names stay
  out of the SDK protocol; put diagnostics in `reason` if needed.
- `fingerprintHint` is a coarse network identity. Native: for Wi-Fi, Ethernet and
  other links a 16-hex-digit SHA-256 digest, of the interface kind and the default
  gateway on iOS and macOS, of the interface kind, the default gateways and the DNS
  servers on Android (the Flutter lifecycle plugin reports the same digests); for
  cellular the operator's MCC-MNC where the platform exposes it (Android). Web:
  `navigator.connection.type`. The core hashes it locally with `interface` into the
  network fingerprint that keys access point health; it is never sent anywhere.
  Never pass an SSID or a raw address.
- Without a session the report only updates the fingerprint. With one, the link
  supervisor probes the current connection or switches as its state machine says;
  there is no reconnect loop outside it.
- The call returns nothing.
- Waking from sleep has no event in a browser, a Tauri webview or Flutter desktop, and
  the monotonic clocks stop while macOS and Linux sleep, so the heartbeat would find a
  dead connection late. The TypeScript lifecycle (with a network source) and the Dart
  one (macOS, Windows, Linux) read the wall clock every 5 s; a gap above 30 s (120 s
  while the page is hidden, or was at the previous reading) repeats the last network
  report with reason `resume`, past the same-state dedupe, so the supervisor probes the
  link at once. A wrong guess costs one probe. Hosts that report through their own
  driver call the exported `watchClockJumps(onJump)` (TypeScript and Dart); Dart
  managed access wraps `PlatformLifecycle` and gets it as is.

Platform code should not duplicate reconnect loops. It should only translate OS
reachability and lifecycle callbacks into these two calls.

## Verification

Run the lightweight gate:

```bash
cargo xtask network-reconnect
```

The gate is also part of `cargo xtask verify`. It checks the core entrypoint, the
direct invoke contract, the SDK API/model contract, every platform codec and adapter,
the TypeScript platform lifecycle, and the no-session regression test.
