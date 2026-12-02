package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// ConversationTimelineSnapshot
public class ConversationTimelineSnapshot {
    // wire: `conversation`. Optional. 
    public let conversation: ?Conversation
    // wire: `freshness`. Last completed synchronization checkpoint for the conversation.
    public let freshness: TimelineFreshness
    // wire: `hasMore`. 
    public let hasMore: Bool
    // wire: `messages`. 
    public let messages: String

    public init(conversation!: ?Conversation, freshness!: TimelineFreshness, hasMore!: Bool, messages!: String) {
        this.conversation = conversation
        this.freshness = freshness
        this.hasMore = hasMore
        this.messages = messages
    }
}
