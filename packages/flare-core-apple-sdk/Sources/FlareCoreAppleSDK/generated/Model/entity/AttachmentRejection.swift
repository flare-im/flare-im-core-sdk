import Foundation

/// GENERATED. Do not edit by hand.
/// An attachment omitted from the plan.
public struct AttachmentRejection: Codable, Sendable {
    /// wire: `index`. Zero-based candidate position.
    public let index: UInt32
    /// wire: `reasonCode`. Stable code: flare.media.attachment_too_large, flare.media.attachment_too_many_pixels, flare.media.attachment_type_unsupported, flare.media.attachment_count_exceeded, flare.media.attachment_empty, flare.media.attachment_name_invalid, or flare.media.attachment_name_duplicate.
    public let reasonCode: String
    /// wire: `limit`. Maximum bytes, pixels or candidate count, in the unit implied by reasonCode.
    public let limit: UInt32?

    public init(index: UInt32 = 0, reasonCode: String = "", limit: UInt32? = nil) {
        self.index = index
        self.reasonCode = reasonCode
        self.limit = limit
    }
}
