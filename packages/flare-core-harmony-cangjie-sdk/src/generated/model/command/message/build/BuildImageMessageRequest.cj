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
    // wire: `sendOriginal`. Optional. Send the picture as it was picked (「原图」). Without it message.send uploads a JPEG thumbnail (long edge 800) and the picture compressed to a long edge of at most 2560, and fills width, height and blurhash.
    public let sendOriginal: ?Bool

    public init(conversationId!: String, source!: MediaSource, payload!: ?ImageContentPayload, sendOriginal!: ?Bool) {
        this.conversationId = conversationId
        this.source = source
        this.payload = payload
        this.sendOriginal = sendOriginal
    }
}
