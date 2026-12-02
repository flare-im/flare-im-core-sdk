import Foundation

/// GENERATED. Do not edit by hand.
/// Conversation list response.
public struct ListConversationsResponse: Codable, Sendable {
    /// wire: `conversations`. Returned conversations.
    public let conversations: [Conversation]
    /// wire: `freshness`. Last completed synchronization checkpoint for this projection.
    public let freshness: TimelineFreshness

    public init(conversations: [Conversation] = [], freshness: TimelineFreshness) {
        self.conversations = conversations
        self.freshness = freshness
    }
}
