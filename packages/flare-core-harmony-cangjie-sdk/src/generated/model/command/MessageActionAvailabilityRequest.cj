package flare_core_harmony_cangjie_sdk.model.command

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// message.action_availability request: the message plus the UI state Core cannot see.
public class MessageActionAvailabilityRequest {
    // wire: `messageId`. Client or server message id.
    public let messageId: String
    // wire: `multiSelectMode`. The timeline is in multi-select mode.
    public let multiSelectMode: Bool
    // wire: `isPending`. The message is still waiting to be sent.
    public let isPending: Bool
    // wire: `isFailed`. The send failed.
    public let isFailed: Bool
    // wire: `isPinned`. The message is pinned in its conversation.
    public let isPinned: Bool
    // wire: `isConnected`. The client is connected right now.
    public let isConnected: Bool

    public init(messageId!: String, multiSelectMode!: Bool, isPending!: Bool, isFailed!: Bool, isPinned!: Bool, isConnected!: Bool) {
        this.messageId = messageId
        this.multiSelectMode = multiSelectMode
        this.isPending = isPending
        this.isFailed = isFailed
        this.isPinned = isPinned
        this.isConnected = isConnected
    }
}
