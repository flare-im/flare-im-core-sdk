package flare_core_harmony_cangjie_sdk.model.command

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Selects one image from a locally visible message.
public class CopyableImageRequest {
    // wire: `messageId`. Nonempty client or server ID, up to 128 UTF-8 bytes.
    public let messageId: String
    // wire: `imageIndex`. Optional. Zero-based album index; defaults to the first image.
    public let imageIndex: ?UInt32
    // wire: `quoted`. Optional. Defaults to false. When true, selects the quoted snapshot of a quote.
    public let quoted: ?Bool

    public init(messageId!: String, imageIndex!: ?UInt32, quoted!: ?Bool) {
        this.messageId = messageId
        this.imageIndex = imageIndex
        this.quoted = quoted
    }
}
