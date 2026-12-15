package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** 设置页「提醒」显示的值。 */
data class NotificationAlertPreferences(
    /** wire: `foregroundAlerts`. Show foreground alerts outside the focused conversation. */
    val foregroundAlerts: Boolean = true,
    /** wire: `multiDevice`.  */
    val multiDevice: MultiDeviceAlertPolicy,
    /** wire: `preview`.  */
    val preview: NotificationPreview,
    /** wire: `quietHours`.  */
    val quietHours: AlertQuietHours,
    /** wire: `sound`. Allow the system default notification sound. */
    val sound: Boolean = true,
    /** wire: `vibration`. Allow vibration on devices that support it. */
    val vibration: Boolean = true,
)
