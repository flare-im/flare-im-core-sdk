package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// An attachment omitted from the plan.
public class AttachmentRejection {
    // wire: `index`. Zero-based candidate position.
    public let index: UInt32
    // wire: `reasonCode`. Stable code: flare.media.attachment_too_large, flare.media.attachment_too_many_pixels, flare.media.attachment_type_unsupported, flare.media.attachment_count_exceeded, flare.media.attachment_empty, flare.media.attachment_name_invalid, or flare.media.attachment_name_duplicate.
    public let reasonCode: String
    // wire: `limit`. Optional. Maximum bytes, pixels or candidate count, in the unit implied by reasonCode.
    public let limit: ?UInt32

    public init(index!: UInt32, reasonCode!: String, limit!: ?UInt32) {
        this.index = index
        this.reasonCode = reasonCode
        this.limit = limit
    }
}
