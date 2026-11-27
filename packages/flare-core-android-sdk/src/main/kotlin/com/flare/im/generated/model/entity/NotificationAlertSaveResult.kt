package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** `notification.change_alert_preferences` 的答复：这次改动落定后页面该显示的值。 */
data class NotificationAlertSaveResult(
    /** wire: `saveFailed`. 这一轮保存里有一次被拒或失败（别的设备先改了也算），页面提示「没保存上」。 */
    val saveFailed: Boolean = false,
    /** wire: `superseded`. 之后又改了一次：这个答复不用管，以最后一次改动的答复为准。 */
    val superseded: Boolean = false,
    /** wire: `value`. 保存后存着的值；保存失败时是重新读到的服务端的值。 */
    val value: NotificationAlertPreferences,
)
