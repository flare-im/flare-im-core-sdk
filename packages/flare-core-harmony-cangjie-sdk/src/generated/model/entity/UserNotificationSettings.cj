package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// The user's notification settings, shared by all of the user's devices.
public class UserNotificationSettings {
    // wire: `foregroundAlerts`. Show foreground alerts outside the focused conversation.
    public let foregroundAlerts: Bool
    // wire: `multiDevice`. What a phone does while another device of the user is in use.
    public let multiDevice: MultiDeviceAlertPolicy
    // wire: `preview`. How much a notification shows.
    public let preview: NotificationPreview
    // wire: `quietHours`. Optional. Do-not-disturb hours; absent when the user has none.
    public let quietHours: ?QuietHours
    // wire: `settingsVersion`. Version of the settings; 0 when the user never changed them. Pass it back as baseSettingsVersion so a concurrent change elsewhere is not overwritten.
    public let settingsVersion: UInt64
    // wire: `sound`. Allow the system default notification sound.
    public let sound: Bool
    // wire: `vibration`. Allow vibration on devices that support it.
    public let vibration: Bool

    public init(foregroundAlerts!: Bool, multiDevice!: MultiDeviceAlertPolicy, preview!: NotificationPreview, quietHours!: ?QuietHours, settingsVersion!: UInt64, sound!: Bool, vibration!: Bool) {
        this.foregroundAlerts = foregroundAlerts
        this.multiDevice = multiDevice
        this.preview = preview
        this.quietHours = quietHours
        this.settingsVersion = settingsVersion
        this.sound = sound
        this.vibration = vibration
    }
}
