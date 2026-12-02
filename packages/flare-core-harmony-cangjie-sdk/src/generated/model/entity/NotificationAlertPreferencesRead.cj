package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Local alert preferences and their completed checkpoint.
public class NotificationAlertPreferencesRead {
    // wire: `value`. Optional. 
    public let value: ?NotificationAlertPreferences
    // wire: `freshness`. 
    public let freshness: TimelineFreshness

    public init(value!: ?NotificationAlertPreferences, freshness!: TimelineFreshness) {
        this.value = value
        this.freshness = freshness
    }
}
