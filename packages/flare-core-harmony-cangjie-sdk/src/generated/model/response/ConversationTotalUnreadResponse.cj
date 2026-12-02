package flare_core_harmony_cangjie_sdk.model.response

import flare_core_harmony_cangjie_sdk.model.entity.TimelineFreshness

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Core-owned unread total for the conversations tab badge.
public class ConversationTotalUnreadResponse {
    // wire: `totalUnread`. Unread total across all conversations: archived ones count nothing, muted ones count only their mentions.
    public let totalUnread: UInt64
    // wire: `freshness`. Last completed synchronization checkpoint for this projection.
    public let freshness: TimelineFreshness

    public init(totalUnread!: UInt64, freshness!: TimelineFreshness) {
        this.totalUnread = totalUnread
        this.freshness = freshness
    }
}
