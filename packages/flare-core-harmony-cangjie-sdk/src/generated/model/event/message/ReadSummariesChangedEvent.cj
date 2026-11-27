package flare_core_harmony_cangjie_sdk.model.event.message

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Read summaries of your own messages in a group changed (message.read_summaries_changed).
public class ReadSummariesChangedEvent {
    // wire: `conversationId`. Conversation of the messages.
    public let conversationId: String
    // wire: `messageIds`. Server ids of the messages whose summary changed.
    public let messageIds: String

    public init(conversationId!: String, messageIds!: String) {
        this.conversationId = conversationId
        this.messageIds = messageIds
    }
}
