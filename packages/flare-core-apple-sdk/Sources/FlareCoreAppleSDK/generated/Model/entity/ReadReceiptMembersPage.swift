import Foundation

/// GENERATED. Do not edit by hand.
/// One page of reader identifiers in ascending order, with availability and optional summary and cursor.
public struct ReadReceiptMembersPage: Codable, Sendable {
    /// wire: `conversationId`. 
    public let conversationId: String
    /// wire: `serverMsgId`. 
    public let serverMsgId: String
    /// wire: `available`. 
    public let available: Bool
    /// wire: `summary`. 
    public let summary: MessageReadSummary?
    /// wire: `userIds`. 
    public let userIds: [String]
    /// wire: `nextCursor`. 
    public let nextCursor: String?
    /// wire: `hasMore`. 
    public let hasMore: Bool

    public init(conversationId: String = "", serverMsgId: String = "", available: Bool = false, summary: MessageReadSummary? = nil, userIds: [String] = [], nextCursor: String? = nil, hasMore: Bool = false) {
        self.conversationId = conversationId
        self.serverMsgId = serverMsgId
        self.available = available
        self.summary = summary
        self.userIds = userIds
        self.nextCursor = nextCursor
        self.hasMore = hasMore
    }
}
