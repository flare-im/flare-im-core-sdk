package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// 设置页「提醒」三组显示的值。
public class NotificationAlertPreferences {
    // wire: `multiDevice`. 
    public let multiDevice: MultiDeviceAlertPolicy
    // wire: `preview`. 
    public let preview: NotificationPreview
    // wire: `quietHours`. 
    public let quietHours: AlertQuietHours

    public init(multiDevice!: MultiDeviceAlertPolicy, preview!: NotificationPreview, quietHours!: AlertQuietHours) {
        this.multiDevice = multiDevice
        this.preview = preview
        this.quietHours = quietHours
    }
}
