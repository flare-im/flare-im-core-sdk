import Foundation

/// GENERATED. Do not edit by hand.
/// Unread state of one conversation row, projected by the core.
public struct ConversationUnreadState: Codable, Sendable {
    /// wire: `unreadCount`. Unread messages.
    public let unreadCount: UInt32
    /// wire: `mentionCount`. Unread mentions of the current user.
    public let mentionCount: UInt32
    /// wire: `mentionMe`. Someone mentioned the current user: the mentionMe flag or a mention count above zero.
    public let mentionMe: Bool
    /// wire: `lastReadSeq`. Read position.
    public let lastReadSeq: UInt64
    /// wire: `maxSeq`. Latest conversation seq known locally.
    public let maxSeq: UInt64
    /// wire: `hasUnread`. unreadCount > 0.
    public let hasUnread: Bool
    /// wire: `needsAttention`. Unread messages remain and one of them mentions the current user.
    public let needsAttention: Bool

    public init(unreadCount: UInt32 = 0, mentionCount: UInt32 = 0, mentionMe: Bool = false, lastReadSeq: UInt64 = 0, maxSeq: UInt64 = 0, hasUnread: Bool = false, needsAttention: Bool = false) {
        self.unreadCount = unreadCount
        self.mentionCount = mentionCount
        self.mentionMe = mentionMe
        self.lastReadSeq = lastReadSeq
        self.maxSeq = maxSeq
        self.hasUnread = hasUnread
        self.needsAttention = needsAttention
    }
}
