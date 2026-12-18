package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// One standalone video or file.
public class AttachmentPlanMessage {
    // wire: `index`. Zero-based candidate position.
    public let index: UInt32
    // wire: `kind`. Whether to send the item as a video or a file.
    public let kind: AttachmentMessageKind

    public init(index!: UInt32, kind!: AttachmentMessageKind) {
        this.index = index
        this.kind = kind
    }
}
