package flare_core_harmony_cangjie_sdk.model.response

import flare_core_harmony_cangjie_sdk.model.entity.Message
import flare_core_harmony_cangjie_sdk.model.entity.TimelineFreshness

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// A local message lookup and its checkpoint. Missing or ambiguous messages leave the checkpoint available.
public class MessageLookupResponse {
    // wire: `message`. Optional. 
    public let message: ?Message
    // wire: `freshness`. Last completed synchronization checkpoint for this projection.
    public let freshness: TimelineFreshness

    public init(message!: ?Message, freshness!: TimelineFreshness) {
        this.message = message
        this.freshness = freshness
    }
}
