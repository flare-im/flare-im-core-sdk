import Foundation

/// GENERATED. Do not edit by hand.
/// The locally projected participant, absent when the member is unknown to this account.
public struct ConversationMemberResponse: Codable, Sendable {
    /// wire: `member`. 
    public let member: ConversationParticipant?
    /// wire: `freshness`. Last completed synchronization checkpoint for this projection.
    public let freshness: TimelineFreshness

    public init(member: ConversationParticipant? = nil, freshness: TimelineFreshness) {
        self.member = member
        self.freshness = freshness
    }
}
