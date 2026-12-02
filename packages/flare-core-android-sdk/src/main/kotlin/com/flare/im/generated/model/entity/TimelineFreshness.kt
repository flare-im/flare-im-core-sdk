package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Last successfully materialized synchronization checkpoint for this read scope. */
data class TimelineFreshness(
    /** wire: `firstSyncComplete`. Whether the local projection has finished an initial synchronization. */
    val firstSyncComplete: Boolean = false,
    /** wire: `lastSyncedAt`. Time of the last completed synchronization, in Unix milliseconds. */
    val lastSyncedAt: Long? = null,
    /** wire: `localVersion`. Local checkpoint version (summary watermark for home, sequence for a conversation). */
    val localVersion: Long? = null,
)
