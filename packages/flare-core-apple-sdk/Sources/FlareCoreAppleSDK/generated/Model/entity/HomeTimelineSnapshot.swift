import Foundation

/// GENERATED. Do not edit by hand.
/// HomeTimelineSnapshot
public struct HomeTimelineSnapshot: Codable, Sendable {
    /// wire: `conversations`. 
    public let conversations: [Conversation]
    /// wire: `freshness`. Last completed synchronization checkpoint for the home timeline.
    public let freshness: TimelineFreshness
    /// wire: `syncState`. 
    public let syncState: TimelineSyncState
    /// wire: `totalUnread`. Unread total across all conversations, not only the returned ones (the rule of `conversation.total_unread`).
    public let totalUnread: UInt64

    public init(conversations: [Conversation] = [], freshness: TimelineFreshness, syncState: TimelineSyncState, totalUnread: UInt64 = 0) {
        self.conversations = conversations
        self.freshness = freshness
        self.syncState = syncState
        self.totalUnread = totalUnread
    }
}
