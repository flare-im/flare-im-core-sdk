package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// HomeTimelineSnapshot
public class HomeTimelineSnapshot {
    // wire: `conversations`. 
    public let conversations: String
    // wire: `freshness`. Last completed synchronization checkpoint for the home timeline.
    public let freshness: TimelineFreshness
    // wire: `syncState`. 
    public let syncState: TimelineSyncState
    // wire: `totalUnread`. Unread total across all conversations, not only the returned ones (the rule of `conversation.total_unread`).
    public let totalUnread: UInt64

    public init(conversations!: String, freshness!: TimelineFreshness, syncState!: TimelineSyncState, totalUnread!: UInt64) {
        this.conversations = conversations
        this.freshness = freshness
        this.syncState = syncState
        this.totalUnread = totalUnread
    }
}
