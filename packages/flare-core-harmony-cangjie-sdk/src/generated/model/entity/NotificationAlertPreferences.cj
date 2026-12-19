package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// 设置页「提醒」显示的值。
public class NotificationAlertPreferences {
    // wire: `multiDevice`. 
    public let multiDevice: MultiDeviceAlertPolicy
    // wire: `preview`. 
    public let preview: NotificationPreview
    // wire: `quietHours`. 
    public let quietHours: AlertQuietHours
    // wire: `sound`. Allow the notification alert sound.
    public let sound: Bool
    // wire: `vibration`. Allow vibration on devices that support it.
    public let vibration: Bool

    public init(multiDevice!: MultiDeviceAlertPolicy, preview!: NotificationPreview, quietHours!: AlertQuietHours, sound!: Bool, vibration!: Bool) {
        this.multiDevice = multiDevice
        this.preview = preview
        this.quietHours = quietHours
        this.sound = sound
        this.vibration = vibration
    }
}
