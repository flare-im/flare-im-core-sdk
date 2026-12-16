import Foundation

/// GENERATED. Do not edit by hand.
/// A short span of CPU time the platform got in the background (an Android alarm).
public struct WakeRequest: Codable, Sendable {
    /// wire: `budgetMs`. How long the platform holds the device awake, in milliseconds; the engine uses at most 30000 of it.
    public let budgetMs: UInt32

    public init(budgetMs: UInt32 = 0) {
        self.budgetMs = budgetMs
    }
}
