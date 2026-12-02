package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Local notification settings and their completed checkpoint. */
data class NotificationSettingsRead(
    /** wire: `value`.  */
    val value: UserNotificationSettings? = null,
    /** wire: `freshness`.  */
    val freshness: TimelineFreshness,
)
