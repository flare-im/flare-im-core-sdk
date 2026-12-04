package flare_core_harmony_cangjie_sdk.model.command.message.build

import flare_core_harmony_cangjie_sdk.model.content.AudioContentPayload
import flare_core_harmony_cangjie_sdk.model.entity.MediaSource

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Build an audio message.
public class BuildAudioMessageRequest {
    // wire: `conversationId`. Target conversation id.
    public let conversationId: String
    // wire: `source`. Where the audio or voice clip comes from; a local source is uploaded by message.send.
    public let source: MediaSource
    // wire: `payload`. Optional. Optional audio payload.
    public let payload: ?AudioContentPayload

    public init(conversationId!: String, source!: MediaSource, payload!: ?AudioContentPayload) {
        this.conversationId = conversationId
        this.source = source
        this.payload = payload
    }
}
