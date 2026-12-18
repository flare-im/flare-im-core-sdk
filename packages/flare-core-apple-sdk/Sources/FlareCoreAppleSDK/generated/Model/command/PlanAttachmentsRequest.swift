import Foundation

/// GENERATED. Do not edit by hand.
/// Attachment planning input.
public struct PlanAttachmentsRequest: Codable, Sendable {
    /// wire: `candidates`. Empty returns empty groups. Positions from the tenth onwards are rejected.
    public let candidates: [AttachmentCandidate]

    public init(candidates: [AttachmentCandidate] = []) {
        self.candidates = candidates
    }
}
