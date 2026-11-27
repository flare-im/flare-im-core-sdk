import Foundation

/// GENERATED. Do not edit by hand.
/// `notification.change_alert_preferences` 的答复：这次改动落定后页面该显示的值。
public struct NotificationAlertSaveResult: Codable, Sendable {
    /// wire: `saveFailed`. 这一轮保存里有一次被拒或失败（别的设备先改了也算），页面提示「没保存上」。
    public let saveFailed: Bool
    /// wire: `superseded`. 之后又改了一次：这个答复不用管，以最后一次改动的答复为准。
    public let superseded: Bool
    /// wire: `value`. 保存后存着的值；保存失败时是重新读到的服务端的值。
    public let value: NotificationAlertPreferences

    public init(saveFailed: Bool = false, superseded: Bool = false, value: NotificationAlertPreferences) {
        self.saveFailed = saveFailed
        self.superseded = superseded
        self.value = value
    }
}
