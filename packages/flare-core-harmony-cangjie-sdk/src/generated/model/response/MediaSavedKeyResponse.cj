package flare_core_harmony_cangjie_sdk.model.response

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// media.saved_key answer.
public class MediaSavedKeyResponse {
    // wire: `downloadKey`. Optional. The key the message's saved copy is found by; absent for an album, a voice message or a message without media.
    public let downloadKey: ?String

    public init(downloadKey!: ?String) {
        this.downloadKey = downloadKey
    }
}
