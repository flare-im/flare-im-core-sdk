package flare_core_harmony_cangjie_sdk.model.response

import flare_core_harmony_cangjie_sdk.model.entity.TimelineFreshness

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Conversation list response.
public class ListConversationsResponse {
    // wire: `conversations`. Returned conversations.
    public let conversations: String
    // wire: `freshness`. Last completed synchronization checkpoint for this projection.
    public let freshness: TimelineFreshness

    public init(conversations!: String, freshness!: TimelineFreshness) {
        this.conversations = conversations
        this.freshness = freshness
    }
}
