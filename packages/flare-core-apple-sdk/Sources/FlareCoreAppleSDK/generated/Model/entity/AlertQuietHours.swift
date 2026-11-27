import Foundation

/// GENERATED. Do not edit by hand.
/// 勿扰一组显示的值：关着时也带着时间，再打开时从这份时间开始。
public struct AlertQuietHours: Codable, Sendable {
    /// wire: `allowMentions`. 
    public let allowMentions: Bool
    /// wire: `enabled`. 
    public let enabled: Bool
    /// wire: `endMinute`. 
    public let endMinute: UInt32
    /// wire: `startMinute`. 
    public let startMinute: UInt32
    /// wire: `weekdays`. 
    public let weekdays: UInt32

    public init(allowMentions: Bool = false, enabled: Bool = false, endMinute: UInt32 = 0, startMinute: UInt32 = 0, weekdays: UInt32 = 0) {
        self.allowMentions = allowMentions
        self.enabled = enabled
        self.endMinute = endMinute
        self.startMinute = startMinute
        self.weekdays = weekdays
    }
}
