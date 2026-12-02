package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// The local checkpoint for a user's presence in the current account session.
public class PresenceFreshness {
    // wire: `localVersion`. Optional. Local projection version, absent until a hint or snapshot has arrived.
    public let localVersion: ?UInt64
    // wire: `lastSyncedAt`. Optional. Unix milliseconds at which a complete presence snapshot was applied.
    public let lastSyncedAt: ?Int64
    // wire: `firstSyncComplete`. Whether the current cache entry has a complete presence snapshot.
    public let firstSyncComplete: Bool

    public init(localVersion!: ?UInt64, lastSyncedAt!: ?Int64, firstSyncComplete!: Bool) {
        this.localVersion = localVersion
        this.lastSyncedAt = lastSyncedAt
        this.firstSyncComplete = firstSyncComplete
    }
}
