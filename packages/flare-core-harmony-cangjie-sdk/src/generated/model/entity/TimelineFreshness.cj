package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Last successfully materialized synchronization checkpoint for this read scope.
public class TimelineFreshness {
    // wire: `firstSyncComplete`. Whether the local projection has finished an initial synchronization.
    public let firstSyncComplete: Bool
    // wire: `lastSyncedAt`. Optional. Time of the last completed synchronization, in Unix milliseconds.
    public let lastSyncedAt: ?UInt64
    // wire: `localVersion`. Optional. Local checkpoint version (summary watermark for home, sequence for a conversation).
    public let localVersion: ?UInt64

    public init(firstSyncComplete!: Bool, lastSyncedAt!: ?UInt64, localVersion!: ?UInt64) {
        this.firstSyncComplete = firstSyncComplete
        this.lastSyncedAt = lastSyncedAt
        this.localVersion = localVersion
    }
}
