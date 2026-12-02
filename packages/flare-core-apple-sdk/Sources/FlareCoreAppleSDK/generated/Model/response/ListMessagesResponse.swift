import Foundation

/// GENERATED. Do not edit by hand.
/// Message page response.
public struct ListMessagesResponse: Sendable {
    /// wire: `messages`. Returned messages.
    public let messages: [Message]
    /// wire: `freshness`. Last completed synchronization checkpoint for this projection.
    public let freshness: TimelineFreshness

    public init(messages: [Message] = [], freshness: TimelineFreshness) {
        self.messages = messages
        self.freshness = freshness
    }
}
