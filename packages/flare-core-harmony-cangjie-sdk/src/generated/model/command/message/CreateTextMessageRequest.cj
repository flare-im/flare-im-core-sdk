package flare_core_harmony_cangjie_sdk.model.command.message

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Create a text message draft for a conversation.
public class CreateTextMessageRequest {
    // wire: `conversationId`. Target conversation id.
    public let conversationId: String
    // wire: `text`. Text body.
    public let text: String
    // wire: `mentionUsers`. Optional. User ids mentioned in the text body; Core resolves @userId spans into typed mentions.
    public let mentionUsers: ?String
    // wire: `mentionAll`. Optional. Whether the message mentions every member of the conversation.
    public let mentionAll: ?Bool

    public init(conversationId!: String, text!: String, mentionUsers!: ?String, mentionAll!: ?Bool) {
        this.conversationId = conversationId
        this.text = text
        this.mentionUsers = mentionUsers
        this.mentionAll = mentionAll
    }
}
