package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** What a wake found, and when the platform should wake the engine again. */
data class WakeResult(
    /** wire: `nextWakeInMs`. Milliseconds until the link's next heartbeat is due. Absent when the platform need not wake the engine: the app is in the foreground, the platform hands the link to the push channel in the background (iOS), or there is no usable session. */
    val nextWakeInMs: Long? = null,
    /** wire: `online`. The link is connected and synced when the answer is given. */
    val online: Boolean = false,
)
