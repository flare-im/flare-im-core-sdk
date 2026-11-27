import Foundation

/// GENERATED. Do not edit by hand.
/// Read summaries of your own messages in a group changed (message.read_summaries_changed).
public struct ReadSummariesChangedEvent: Codable, Sendable {
    /// wire: `conversationId`. Conversation of the messages.
    public let conversationId: String
    /// wire: `messageIds`. Server ids of the messages whose summary changed.
    public let messageIds: [String]

    public init(conversationId: String = "", messageIds: [String] = []) {
        self.conversationId = conversationId
        self.messageIds = messageIds
    }
}
