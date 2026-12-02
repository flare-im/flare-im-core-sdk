package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// One page of reader identifiers in ascending order, with availability and optional summary and cursor.
public class ReadReceiptMembersPage {
    // wire: `conversationId`. 
    public let conversationId: String
    // wire: `serverMsgId`. 
    public let serverMsgId: String
    // wire: `available`. 
    public let available: Bool
    // wire: `summary`. Optional. 
    public let summary: ?MessageReadSummary
    // wire: `userIds`. 
    public let userIds: String
    // wire: `nextCursor`. Optional. 
    public let nextCursor: ?String
    // wire: `hasMore`. 
    public let hasMore: Bool

    public init(conversationId!: String, serverMsgId!: String, available!: Bool, summary!: ?MessageReadSummary, userIds!: String, nextCursor!: ?String, hasMore!: Bool) {
        this.conversationId = conversationId
        this.serverMsgId = serverMsgId
        this.available = available
        this.summary = summary
        this.userIds = userIds
        this.nextCursor = nextCursor
        this.hasMore = hasMore
    }
}
