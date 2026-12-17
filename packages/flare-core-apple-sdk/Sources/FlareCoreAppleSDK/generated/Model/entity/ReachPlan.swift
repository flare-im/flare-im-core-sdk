import Foundation

/// GENERATED. Do not edit by hand.
/// What the platform should do to keep the app reachable in the background.
public struct ReachPlan: Codable, Sendable {
    /// wire: `backgroundLink`. Keep the resident background service running (start it again if the system refused or killed it).
    public let backgroundLink: Bool
    /// wire: `level`. Who alerts the user to a new message in the background.
    public let level: ReachLevel
    /// wire: `periodicCatchUp`. Schedule the periodic background task that catches up.
    public let periodicCatchUp: Bool

    public init(backgroundLink: Bool = false, level: ReachLevel, periodicCatchUp: Bool = false) {
        self.backgroundLink = backgroundLink
        self.level = level
        self.periodicCatchUp = periodicCatchUp
    }
}
