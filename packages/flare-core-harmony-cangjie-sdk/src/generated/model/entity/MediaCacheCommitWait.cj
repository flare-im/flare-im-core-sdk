package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// The latest snapshot above the requested revision, or null on wait timeout.
public class MediaCacheCommitWait {
    // wire: `snapshot`. Optional. Updated watch snapshot when a newer commit landed, or null on timeout.
    public let snapshot: ?MediaCacheWatchSnapshot

    public init(snapshot!: ?MediaCacheWatchSnapshot) {
        this.snapshot = snapshot
    }
}
