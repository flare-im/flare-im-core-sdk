package flare_core_harmony_cangjie_sdk.model.command

import flare_core_harmony_cangjie_sdk.model.entity.UserRef

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Identifies a member of a conversation in the active account's local projection.
public class ConversationMemberRequest {
    // wire: `conversationId`. 
    public let conversationId: String
    // wire: `user`. 
    public let user: UserRef

    public init(conversationId!: String, user!: UserRef) {
        this.conversationId = conversationId
        this.user = user
    }
}
