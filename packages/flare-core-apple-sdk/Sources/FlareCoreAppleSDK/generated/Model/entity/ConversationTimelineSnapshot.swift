import Foundation

/// GENERATED. Do not edit by hand.
/// ConversationTimelineSnapshot
public struct ConversationTimelineSnapshot: Sendable {
    /// wire: `conversation`. 
    public let conversation: Conversation?
    /// wire: `freshness`. Last completed synchronization checkpoint for the conversation.
    public let freshness: TimelineFreshness
    /// wire: `hasMore`. 
    public let hasMore: Bool
    /// wire: `messages`. 
    public let messages: [Message]

    public init(conversation: Conversation? = nil, freshness: TimelineFreshness, hasMore: Bool = false, messages: [Message] = []) {
        self.conversation = conversation
        self.freshness = freshness
        self.hasMore = hasMore
        self.messages = messages
    }
}
