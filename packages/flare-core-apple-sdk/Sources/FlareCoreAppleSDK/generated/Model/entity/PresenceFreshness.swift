import Foundation

/// GENERATED. Do not edit by hand.
/// The local checkpoint for a user's presence in the current account session.
public struct PresenceFreshness: Codable, Sendable {
    /// wire: `localVersion`. Local projection version, absent until a hint or snapshot has arrived.
    public let localVersion: UInt64?
    /// wire: `lastSyncedAt`. Unix milliseconds at which a complete presence snapshot was applied.
    public let lastSyncedAt: Int64?
    /// wire: `firstSyncComplete`. Whether the current cache entry has a complete presence snapshot.
    public let firstSyncComplete: Bool

    public init(localVersion: UInt64? = nil, lastSyncedAt: Int64? = nil, firstSyncComplete: Bool = false) {
        self.localVersion = localVersion
        self.lastSyncedAt = lastSyncedAt
        self.firstSyncComplete = firstSyncComplete
    }
}
