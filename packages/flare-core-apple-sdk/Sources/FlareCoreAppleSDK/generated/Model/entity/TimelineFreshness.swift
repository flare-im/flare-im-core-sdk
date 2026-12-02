import Foundation

/// GENERATED. Do not edit by hand.
/// Last successfully materialized synchronization checkpoint for this read scope.
public struct TimelineFreshness: Codable, Sendable {
    /// wire: `firstSyncComplete`. Whether the local projection has finished an initial synchronization.
    public let firstSyncComplete: Bool
    /// wire: `lastSyncedAt`. Time of the last completed synchronization, in Unix milliseconds.
    public let lastSyncedAt: UInt64?
    /// wire: `localVersion`. Local checkpoint version (summary watermark for home, sequence for a conversation).
    public let localVersion: UInt64?

    public init(firstSyncComplete: Bool = false, lastSyncedAt: UInt64? = nil, localVersion: UInt64? = nil) {
        self.firstSyncComplete = firstSyncComplete
        self.lastSyncedAt = lastSyncedAt
        self.localVersion = localVersion
    }
}
