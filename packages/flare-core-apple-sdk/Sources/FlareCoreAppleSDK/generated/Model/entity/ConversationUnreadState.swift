import Foundation

/// GENERATED. Do not edit by hand.
/// Unread state of one conversation row, projected by the core.
public struct ConversationUnreadState: Codable, Sendable {
    /// wire: `unreadCount`. Unread messages.
    public let unreadCount: [String: String]
    /// wire: `mentionCount`. Unread mentions of the current user.
    public let mentionCount: [String: String]
    /// wire: `mentionMe`. Someone mentioned the current user: the mentionMe flag or a mention count above zero.
    public let mentionMe: Bool
    /// wire: `lastReadSeq`. Read position.
    public let lastReadSeq: [String: String]
    /// wire: `maxSeq`. Latest conversation seq known locally.
    public let maxSeq: [String: String]
    /// wire: `hasUnread`. unreadCount > 0.
    public let hasUnread: Bool
    /// wire: `needsAttention`. Unread messages remain and one of them mentions the current user.
    public let needsAttention: Bool

    public init(unreadCount: [String: String], mentionCount: [String: String], mentionMe: Bool = false, lastReadSeq: [String: String], maxSeq: [String: String], hasUnread: Bool = false, needsAttention: Bool = false) {
        self.unreadCount = unreadCount
        self.mentionCount = mentionCount
        self.mentionMe = mentionMe
        self.lastReadSeq = lastReadSeq
        self.maxSeq = maxSeq
        self.hasUnread = hasUnread
        self.needsAttention = needsAttention
    }
}
