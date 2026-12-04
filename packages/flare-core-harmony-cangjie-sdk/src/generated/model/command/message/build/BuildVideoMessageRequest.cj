package flare_core_harmony_cangjie_sdk.model.command.message.build

import flare_core_harmony_cangjie_sdk.model.content.VideoContentPayload
import flare_core_harmony_cangjie_sdk.model.entity.MediaSource

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Build a video message.
public class BuildVideoMessageRequest {
    // wire: `conversationId`. Target conversation id.
    public let conversationId: String
    // wire: `source`. Where the video comes from; a local source is uploaded by message.send.
    public let source: MediaSource
    // wire: `payload`. Optional. Optional video payload.
    public let payload: ?VideoContentPayload

    public init(conversationId!: String, source!: MediaSource, payload!: ?VideoContentPayload) {
        this.conversationId = conversationId
        this.source = source
        this.payload = payload
    }
}
