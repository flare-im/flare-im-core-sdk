package flare_core_harmony_cangjie_sdk.model.response

import flare_core_harmony_cangjie_sdk.model.entity.TimelineFreshness

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Message page response.
public class ListMessagesResponse {
    // wire: `messages`. Returned messages.
    public let messages: String
    // wire: `freshness`. Last completed synchronization checkpoint for this projection.
    public let freshness: TimelineFreshness

    public init(messages!: String, freshness!: TimelineFreshness) {
        this.messages = messages
        this.freshness = freshness
    }
}
