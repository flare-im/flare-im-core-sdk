import Foundation

/// GENERATED. Do not edit by hand.
/// Core-owned unread total for the conversations tab badge.
public struct ConversationTotalUnreadResponse: Codable, Sendable {
    /// wire: `totalUnread`. Unread total across all conversations: archived ones count nothing, muted ones count only their mentions.
    public let totalUnread: UInt64
    /// wire: `freshness`. Last completed synchronization checkpoint for this projection.
    public let freshness: TimelineFreshness

    public init(totalUnread: UInt64 = 0, freshness: TimelineFreshness) {
        self.totalUnread = totalUnread
        self.freshness = freshness
    }
}
