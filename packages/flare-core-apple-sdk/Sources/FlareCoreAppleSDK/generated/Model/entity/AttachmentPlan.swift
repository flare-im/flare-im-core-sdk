import Foundation

/// GENERATED. Do not edit by hand.
/// Validation and grouping for one preview.
public struct AttachmentPlan: Codable, Sendable {
    /// wire: `album`. Zero-based image positions in input order.
    public let album: [UInt32]
    /// wire: `messages`. Standalone items in input order.
    public let messages: [AttachmentPlanMessage]
    /// wire: `rejected`. Rejections in input order.
    public let rejected: [AttachmentRejection]

    public init(album: [UInt32] = [], messages: [AttachmentPlanMessage] = [], rejected: [AttachmentRejection] = []) {
        self.album = album
        self.messages = messages
        self.rejected = rejected
    }
}
