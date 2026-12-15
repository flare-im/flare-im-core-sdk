package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Viewer-specific retention projection. All timestamps are Unix milliseconds. */
data class MessageRetentionState(
    /** wire: `lifecycle`. Retention lifecycle. */
    val lifecycle: MessageRetentionLifecycle,
    /** wire: `contentVisibility`. Visibility of the stored content. */
    val contentVisibility: ContentVisibility,
    /** wire: `firstTriggeredAt`. Time of the first authorized open. */
    val firstTriggeredAt: Long? = null,
    /** wire: `expireAt`. Server deadline. */
    val expireAt: Long? = null,
    /** wire: `expiredAt`. Time of expiry. */
    val expiredAt: Long? = null,
    /** wire: `purgedAt`. Time of deletion. */
    val purgedAt: Long? = null,
)
