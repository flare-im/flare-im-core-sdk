package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// UTF-16 code units within the referenced text field.
public class BodyLinkRange {
    // wire: `start`. Zero-based offset from the start of the text field.
    public let start: UInt32
    // wire: `length`. Number of UTF-16 code units in the link span.
    public let length: UInt32

    public init(start!: UInt32, length!: UInt32) {
        this.start = start
        this.length = length
    }
}
