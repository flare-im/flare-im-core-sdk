package flare_core_harmony_cangjie_sdk.model.command.message.build

import flare_core_harmony_cangjie_sdk.model.content.ImageContentPayload
import flare_core_harmony_cangjie_sdk.model.entity.MediaSource

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Build an image message.
public class BuildImageMessageRequest {
    // wire: `conversationId`. Target conversation id.
    public let conversationId: String
    // wire: `source`. Where the image comes from; a local source is uploaded by message.send.
    public let source: MediaSource
    // wire: `payload`. Optional. Optional rich image payload for UI preview.
    public let payload: ?ImageContentPayload

    public init(conversationId!: String, source!: MediaSource, payload!: ?ImageContentPayload) {
        this.conversationId = conversationId
        this.source = source
        this.payload = payload
    }
}
