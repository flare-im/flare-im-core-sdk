import Foundation

/// GENERATED. Do not edit by hand.
/// Create a text message draft for a conversation.
public struct CreateTextMessageRequest: Codable, Sendable {
    /// wire: `conversationId`. Target conversation id.
    public let conversationId: String
    /// wire: `text`. Text body.
    public let text: String
    /// wire: `mentionUsers`. User ids mentioned in the text body; Core resolves @userId spans into typed mentions.
    public let mentionUsers: [String]?
    /// wire: `mentionAll`. Whether the message mentions every member of the conversation.
    public let mentionAll: Bool?

    public init(conversationId: String = "", text: String = "", mentionUsers: [String]? = nil, mentionAll: Bool? = nil) {
        self.conversationId = conversationId
        self.text = text
        self.mentionUsers = mentionUsers
        self.mentionAll = mentionAll
    }
}
