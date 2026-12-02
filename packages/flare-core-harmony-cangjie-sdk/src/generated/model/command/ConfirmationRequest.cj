package flare_core_harmony_cangjie_sdk.model.command

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Wait for the active sender's queued message with a bounded timeout in milliseconds.
public class ConfirmationRequest {
    // wire: `conversationId`. 
    public let conversationId: String
    // wire: `senderId`. 
    public let senderId: String
    // wire: `clientMsgId`. 
    public let clientMsgId: String
    // wire: `timeoutMs`. 
    public let timeoutMs: UInt64

    public init(conversationId!: String, senderId!: String, clientMsgId!: String, timeoutMs!: UInt64) {
        this.conversationId = conversationId
        this.senderId = senderId
        this.clientMsgId = clientMsgId
        this.timeoutMs = timeoutMs
    }
}
