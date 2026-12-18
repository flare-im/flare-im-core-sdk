package flare_core_harmony_cangjie_sdk.model.response

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// One prepared PNG.
public class CopyableImageResponse {
    // wire: `pngBase64`. Standard padded base64 encoding of a PNG. For animated GIF the PNG is its first frame.
    public let pngBase64: String
    // wire: `width`. PNG width in pixels.
    public let width: UInt32
    // wire: `height`. PNG height in pixels.
    public let height: UInt32

    public init(pngBase64!: String, width!: UInt32, height!: UInt32) {
        this.pngBase64 = pngBase64
        this.width = width
        this.height = height
    }
}
