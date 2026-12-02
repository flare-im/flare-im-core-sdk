package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Local notification settings and their completed checkpoint.
public class NotificationSettingsRead {
    // wire: `value`. Optional. 
    public let value: ?UserNotificationSettings
    // wire: `freshness`. 
    public let freshness: TimelineFreshness

    public init(value!: ?UserNotificationSettings, freshness!: TimelineFreshness) {
        this.value = value
        this.freshness = freshness
    }
}
