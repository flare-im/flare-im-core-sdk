package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Where a tapped notification leads; every field is absent when the payload is not for the current account.
public class NotificationTapResult {
    // wire: `conversationId`. Optional. Conversation to open; absent for a personal notice from the user's inbox.
    public let conversationId: ?String
    // wire: `messageId`. Optional. Message to scroll to, when the payload named one.
    public let messageId: ?String
    // wire: `route`. Optional. Where the business wants the tap to lead (the payload's route); opaque to the engine.
    public let route: ?String
    // wire: `seq`. Optional. Conversation seq of that message.
    public let seq: ?UInt64

    public init(conversationId!: ?String, messageId!: ?String, route!: ?String, seq!: ?UInt64) {
        this.conversationId = conversationId
        this.messageId = messageId
        this.route = route
        this.seq = seq
    }
}
