package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** The local checkpoint for a user's presence in the current account session. */
data class PresenceFreshness(
    /** wire: `localVersion`. Local projection version, absent until a hint or snapshot has arrived. */
    val localVersion: Long? = null,
    /** wire: `lastSyncedAt`. Unix milliseconds at which a complete presence snapshot was applied. */
    val lastSyncedAt: Long? = null,
    /** wire: `firstSyncComplete`. Whether the current cache entry has a complete presence snapshot. */
    val firstSyncComplete: Boolean = false,
)
