import Foundation

/// GENERATED. Do not edit by hand.
/// Facts the platform reports about keeping the app reachable in the background. A field left out keeps its last reported value; each starts as `false`.
public struct ReachFacts: Codable, Sendable {
    /// wire: `powerSaver`. The system power saver is on.
    public let powerSaver: Bool?
    /// wire: `residentRunning`. The resident background service is running now.
    public let residentRunning: Bool?
    /// wire: `residentSwitch`. The user's switch for the resident background service is on.
    public let residentSwitch: Bool?

    public init(powerSaver: Bool? = nil, residentRunning: Bool? = nil, residentSwitch: Bool? = nil) {
        self.powerSaver = powerSaver
        self.residentRunning = residentRunning
        self.residentSwitch = residentSwitch
    }
}
