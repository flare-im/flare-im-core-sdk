import Foundation

/// GENERATED. Do not edit by hand.
/// One account session's local media key at a monotonic commit revision. sessionGeneration and revision are decimal u64 strings. A null entry means no indexed file currently survives.
public struct MediaCacheWatchSnapshot: Codable, Sendable {
    /// wire: `subscriptionId`. Watch subscription identifier.
    public let subscriptionId: String
    /// wire: `sessionGeneration`. Decimal u64 string identifying the owning account session generation.
    public let sessionGeneration: String
    /// wire: `mediaKey`. Normalized local media cache key.
    public let mediaKey: String
    /// wire: `revision`. Monotonic decimal u64 commit revision for this watch.
    public let revision: String
    /// wire: `entry`. Current surviving local cache entry, or null if absent.
    public let entry: MediaCacheEntry?

    public init(subscriptionId: String = "", sessionGeneration: String = "", mediaKey: String = "", revision: String = "", entry: MediaCacheEntry? = nil) {
        self.subscriptionId = subscriptionId
        self.sessionGeneration = sessionGeneration
        self.mediaKey = mediaKey
        self.revision = revision
        self.entry = entry
    }
}
