package flare_core_harmony_cangjie_sdk.model.command.message.build

import flare_core_harmony_cangjie_sdk.model.content.ImageGroupContentPayload

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Build an image group message.
public class BuildImageGroupMessageRequest {
    // wire: `conversationId`. Target conversation id.
    public let conversationId: String
    // wire: `payload`. Image group payload.
    public let payload: ImageGroupContentPayload
    // wire: `sendOriginal`. Optional. Keep the picked bytes for every local picture in this album. Defaults to false. On send, supported pictures get dimensions and a blurhash. Animations and undecodable files always keep their original bytes.
    public let sendOriginal: ?Bool

    public init(conversationId!: String, payload!: ImageGroupContentPayload, sendOriginal!: ?Bool) {
        this.conversationId = conversationId
        this.payload = payload
        this.sendOriginal = sendOriginal
    }
}
