package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** 勿扰一组显示的值：关着时也带着时间，再打开时从这份时间开始。 */
data class AlertQuietHours(
    /** wire: `allowMentions`.  */
    val allowMentions: Boolean = false,
    /** wire: `enabled`.  */
    val enabled: Boolean = false,
    /** wire: `endMinute`.  */
    val endMinute: Int = 0,
    /** wire: `startMinute`.  */
    val startMinute: Int = 0,
    /** wire: `weekdays`.  */
    val weekdays: Int = 0,
)
