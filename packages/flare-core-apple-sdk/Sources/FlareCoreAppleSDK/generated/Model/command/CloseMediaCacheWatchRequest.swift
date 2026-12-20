import Foundation

/// GENERATED. Do not edit by hand.
/// Release the watch on the same SDK handle and account session. Returns true on removal, false for an unknown or already closed ID.
public struct CloseMediaCacheWatchRequest: Codable, Sendable {
    /// wire: `subscriptionId`. Watch subscription identifier to release.
    public let subscriptionId: String

    public init(subscriptionId: String = "") {
        self.subscriptionId = subscriptionId
    }
}
