import Foundation

/// GENERATED. Do not edit by hand.
/// Local alert preferences and their completed checkpoint.
public struct NotificationAlertPreferencesRead: Codable, Sendable {
    /// wire: `value`. 
    public let value: NotificationAlertPreferences?
    /// wire: `freshness`. 
    public let freshness: TimelineFreshness

    public init(value: NotificationAlertPreferences? = nil, freshness: TimelineFreshness) {
        self.value = value
        self.freshness = freshness
    }
}
