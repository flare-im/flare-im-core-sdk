import Foundation

/// GENERATED. Do not edit by hand.
/// A local message lookup and its checkpoint. Missing or ambiguous messages leave the checkpoint available.
public struct MessageLookupResponse: Sendable {
    /// wire: `message`. 
    public let message: Message?
    /// wire: `freshness`. Last completed synchronization checkpoint for this projection.
    public let freshness: TimelineFreshness

    public init(message: Message? = nil, freshness: TimelineFreshness) {
        self.message = message
        self.freshness = freshness
    }
}
