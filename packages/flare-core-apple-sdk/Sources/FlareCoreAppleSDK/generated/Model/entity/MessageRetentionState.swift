import Foundation

/// GENERATED. Do not edit by hand.
/// Viewer-specific retention projection. All timestamps are Unix milliseconds.
public struct MessageRetentionState: Codable, Sendable {
    /// wire: `lifecycle`. Retention lifecycle.
    public let lifecycle: MessageRetentionLifecycle
    /// wire: `contentVisibility`. Visibility of the stored content.
    public let contentVisibility: ContentVisibility
    /// wire: `firstTriggeredAt`. Time of the first authorized open.
    public let firstTriggeredAt: Int64?
    /// wire: `expireAt`. Server deadline.
    public let expireAt: Int64?
    /// wire: `expiredAt`. Time of expiry.
    public let expiredAt: Int64?
    /// wire: `purgedAt`. Time of deletion.
    public let purgedAt: Int64?

    public init(lifecycle: MessageRetentionLifecycle, contentVisibility: ContentVisibility, firstTriggeredAt: Int64? = nil, expireAt: Int64? = nil, expiredAt: Int64? = nil, purgedAt: Int64? = nil) {
        self.lifecycle = lifecycle
        self.contentVisibility = contentVisibility
        self.firstTriggeredAt = firstTriggeredAt
        self.expireAt = expireAt
        self.expiredAt = expiredAt
        self.purgedAt = purgedAt
    }
}
