import Foundation

/// GENERATED. Do not edit by hand.
/// media.save_plan answer.
public struct MediaSavePlanResponse: Codable, Sendable {
    /// wire: `items`. In message order; empty when the message carries nothing to save.
    public let items: [MediaSavePlanItem]

    public init(items: [MediaSavePlanItem] = []) {
        self.items = items
    }
}
