package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** The latest snapshot above the requested revision, or null on wait timeout. */
data class MediaCacheCommitWait(
    /** wire: `snapshot`. Updated watch snapshot when a newer commit landed, or null on timeout. */
    val snapshot: MediaCacheWatchSnapshot? = null,
)
