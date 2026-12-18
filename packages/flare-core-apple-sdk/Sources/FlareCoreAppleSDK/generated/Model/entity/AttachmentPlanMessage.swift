import Foundation

/// GENERATED. Do not edit by hand.
/// One standalone video or file.
public struct AttachmentPlanMessage: Codable, Sendable {
    /// wire: `index`. Zero-based candidate position.
    public let index: UInt32
    /// wire: `kind`. Whether to send the item as a video or a file.
    public let kind: AttachmentMessageKind

    public init(index: UInt32 = 0, kind: AttachmentMessageKind) {
        self.index = index
        self.kind = kind
    }
}
