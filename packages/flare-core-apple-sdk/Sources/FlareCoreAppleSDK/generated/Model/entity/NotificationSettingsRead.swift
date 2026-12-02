import Foundation

/// GENERATED. Do not edit by hand.
/// Local notification settings and their completed checkpoint.
public struct NotificationSettingsRead: Codable, Sendable {
    /// wire: `value`. 
    public let value: UserNotificationSettings?
    /// wire: `freshness`. 
    public let freshness: TimelineFreshness

    public init(value: UserNotificationSettings? = nil, freshness: TimelineFreshness) {
        self.value = value
        self.freshness = freshness
    }
}
