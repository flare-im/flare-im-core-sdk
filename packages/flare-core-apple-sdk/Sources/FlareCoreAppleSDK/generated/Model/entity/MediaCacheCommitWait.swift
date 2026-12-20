import Foundation

/// GENERATED. Do not edit by hand.
/// The latest snapshot above the requested revision, or null on wait timeout.
public struct MediaCacheCommitWait: Codable, Sendable {
    /// wire: `snapshot`. Updated watch snapshot when a newer commit landed, or null on timeout.
    public let snapshot: MediaCacheWatchSnapshot?

    public init(snapshot: MediaCacheWatchSnapshot? = nil) {
        self.snapshot = snapshot
    }
}
