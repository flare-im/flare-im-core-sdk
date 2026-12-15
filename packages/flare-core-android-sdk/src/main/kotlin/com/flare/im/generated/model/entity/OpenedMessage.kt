package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Single-use result. Do not log, persist or cache the content. */
data class OpenedMessage(
    /** wire: `expired`. No content may be displayed. */
    val expired: Boolean = false,
    /** wire: `text`. Text for the current viewer. */
    val text: String? = null,
    /** wire: `imageBase64`. Inline JPEG or PNG bytes as standard base64. */
    val imageBase64: String? = null,
    /** wire: `firstTriggeredAt`. First authorized open in Unix milliseconds. */
    val firstTriggeredAt: Long? = null,
    /** wire: `expireAt`. Display deadline in Unix milliseconds. */
    val expireAt: Long? = null,
    /** wire: `remainingMs`. Remaining display time at delivery in milliseconds. */
    val remainingMs: Long = 0L,
)
