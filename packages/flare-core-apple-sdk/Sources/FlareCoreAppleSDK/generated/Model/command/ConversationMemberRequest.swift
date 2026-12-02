import Foundation

/// GENERATED. Do not edit by hand.
/// Identifies a member of a conversation in the active account's local projection.
public struct ConversationMemberRequest: Codable, Sendable {
    /// wire: `conversationId`. 
    public let conversationId: String
    /// wire: `user`. 
    public let user: UserRef

    public init(conversationId: String = "", user: UserRef) {
        self.conversationId = conversationId
        self.user = user
    }
}
