import Foundation

/// GENERATED. Do not edit by hand.
/// Conversation lookup and its local checkpoint. An absent conversation leaves the checkpoint available.
public struct ConversationLookupResponse: Codable, Sendable {
    /// wire: `conversation`. 
    public let conversation: Conversation?
    /// wire: `freshness`. Last completed synchronization checkpoint for this projection.
    public let freshness: TimelineFreshness

    public init(conversation: Conversation? = nil, freshness: TimelineFreshness) {
        self.conversation = conversation
        self.freshness = freshness
    }
}
