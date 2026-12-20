import Foundation

/// GENERATED. Do not edit by hand.
/// Whether this call removed the subscription.
public struct CloseMediaCacheWatchResponse: Codable, Sendable {
    /// wire: `closed`. True when the subscription was active and removed.
    public let closed: Bool

    public init(closed: Bool = false) {
        self.closed = closed
    }
}
