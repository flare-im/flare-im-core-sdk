package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** 设置页「提醒」三组显示的值。 */
data class NotificationAlertPreferences(
    /** wire: `multiDevice`.  */
    val multiDevice: MultiDeviceAlertPolicy,
    /** wire: `preview`.  */
    val preview: NotificationPreview,
    /** wire: `quietHours`.  */
    val quietHours: AlertQuietHours,
)
