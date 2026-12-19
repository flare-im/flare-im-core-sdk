import Foundation

/// GENERATED. Do not edit by hand.
/// 设置页「提醒」显示的值。
public struct NotificationAlertPreferences: Codable, Sendable {
    /// wire: `multiDevice`. 
    public let multiDevice: MultiDeviceAlertPolicy
    /// wire: `preview`. 
    public let preview: NotificationPreview
    /// wire: `quietHours`. 
    public let quietHours: AlertQuietHours
    /// wire: `sound`. Allow the notification alert sound.
    public let sound: Bool
    /// wire: `vibration`. Allow vibration on devices that support it.
    public let vibration: Bool

    public init(multiDevice: MultiDeviceAlertPolicy, preview: NotificationPreview, quietHours: AlertQuietHours, sound: Bool = true, vibration: Bool = true) {
        self.multiDevice = multiDevice
        self.preview = preview
        self.quietHours = quietHours
        self.sound = sound
        self.vibration = vibration
    }
}
