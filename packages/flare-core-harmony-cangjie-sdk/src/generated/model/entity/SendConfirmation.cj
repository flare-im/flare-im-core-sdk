package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Persisted carries the server ID and conversation sequence; failed carries the terminal reason. JavaScript adapters reject a sequence outside the safe integer range.
public class SendConfirmation {
    // wire: `state`. 
    public let state: SendConfirmationState
    // wire: `serverId`. Optional. 
    public let serverId: ?String
    // wire: `conversationSeq`. Optional. 
    public let conversationSeq: ?UInt64
    // wire: `reason`. Optional. 
    public let reason: ?String

    public init(state!: SendConfirmationState, serverId!: ?String, conversationSeq!: ?UInt64, reason!: ?String) {
        this.state = state
        this.serverId = serverId
        this.conversationSeq = conversationSeq
        this.reason = reason
    }
}
