package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// What a wake found, and when the platform should wake the engine again.
public class WakeResult {
    // wire: `nextWakeInMs`. Optional. Milliseconds until the link's next heartbeat is due. Absent when the platform need not wake the engine: the app is in the foreground, the platform hands the link to the push channel in the background (iOS), or there is no usable session.
    public let nextWakeInMs: ?UInt64
    // wire: `online`. The link is connected and synced when the answer is given.
    public let online: Bool

    public init(nextWakeInMs!: ?UInt64, online!: Bool) {
        this.nextWakeInMs = nextWakeInMs
        this.online = online
    }
}
