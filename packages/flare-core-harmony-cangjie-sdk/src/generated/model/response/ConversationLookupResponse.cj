package flare_core_harmony_cangjie_sdk.model.response

import flare_core_harmony_cangjie_sdk.model.entity.Conversation
import flare_core_harmony_cangjie_sdk.model.entity.TimelineFreshness

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Conversation lookup and its local checkpoint. An absent conversation leaves the checkpoint available.
public class ConversationLookupResponse {
    // wire: `conversation`. Optional. 
    public let conversation: ?Conversation
    // wire: `freshness`. Last completed synchronization checkpoint for this projection.
    public let freshness: TimelineFreshness

    public init(conversation!: ?Conversation, freshness!: TimelineFreshness) {
        this.conversation = conversation
        this.freshness = freshness
    }
}
