package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// 勿扰一组显示的值：关着时也带着时间，再打开时从这份时间开始。
public class AlertQuietHours {
    // wire: `allowMentions`. 
    public let allowMentions: Bool
    // wire: `enabled`. 
    public let enabled: Bool
    // wire: `endMinute`. 
    public let endMinute: UInt32
    // wire: `startMinute`. 
    public let startMinute: UInt32
    // wire: `weekdays`. 
    public let weekdays: UInt32

    public init(allowMentions!: Bool, enabled!: Bool, endMinute!: UInt32, startMinute!: UInt32, weekdays!: UInt32) {
        this.allowMentions = allowMentions
        this.enabled = enabled
        this.endMinute = endMinute
        this.startMinute = startMinute
        this.weekdays = weekdays
    }
}
