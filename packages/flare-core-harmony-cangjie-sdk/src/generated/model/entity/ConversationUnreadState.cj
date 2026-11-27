package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Unread state of one conversation row, projected by the core.
public class ConversationUnreadState {
    // wire: `unreadCount`. Unread messages.
    public let unreadCount: UInt32
    // wire: `mentionCount`. Unread mentions of the current user.
    public let mentionCount: UInt32
    // wire: `mentionMe`. Someone mentioned the current user: the mentionMe flag or a mention count above zero.
    public let mentionMe: Bool
    // wire: `lastReadSeq`. Read position.
    public let lastReadSeq: UInt64
    // wire: `maxSeq`. Latest conversation seq known locally.
    public let maxSeq: UInt64
    // wire: `hasUnread`. unreadCount > 0.
    public let hasUnread: Bool
    // wire: `needsAttention`. Unread messages remain and one of them mentions the current user.
    public let needsAttention: Bool

    public init(unreadCount!: UInt32, mentionCount!: UInt32, mentionMe!: Bool, lastReadSeq!: UInt64, maxSeq!: UInt64, hasUnread!: Bool, needsAttention!: Bool) {
        this.unreadCount = unreadCount
        this.mentionCount = mentionCount
        this.mentionMe = mentionMe
        this.lastReadSeq = lastReadSeq
        this.maxSeq = maxSeq
        this.hasUnread = hasUnread
        this.needsAttention = needsAttention
    }
}
