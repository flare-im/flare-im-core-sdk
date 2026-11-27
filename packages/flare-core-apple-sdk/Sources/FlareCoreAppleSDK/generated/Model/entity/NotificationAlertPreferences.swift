import Foundation

/// GENERATED. Do not edit by hand.
/// 设置页「提醒」三组显示的值。
public struct NotificationAlertPreferences: Codable, Sendable {
    /// wire: `multiDevice`. 
    public let multiDevice: MultiDeviceAlertPolicy
    /// wire: `preview`. 
    public let preview: NotificationPreview
    /// wire: `quietHours`. 
    public let quietHours: AlertQuietHours

    public init(multiDevice: MultiDeviceAlertPolicy, preview: NotificationPreview, quietHours: AlertQuietHours) {
        self.multiDevice = multiDevice
        self.preview = preview
        self.quietHours = quietHours
    }
}
