import Foundation

/// GENERATED. Do not edit by hand.
/// The active account's notification settings projection is available or advanced.
public struct NotificationSettingsUpdatedEvent: Codable, Sendable {
    /// wire: `settingsVersion`. 
    public let settingsVersion: UInt64

    public init(settingsVersion: UInt64 = 0) {
        self.settingsVersion = settingsVersion
    }
}
