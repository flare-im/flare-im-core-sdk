package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** One account session's local media key at a monotonic commit revision. sessionGeneration and revision are decimal u64 strings. A null entry means no indexed file currently survives. */
data class MediaCacheWatchSnapshot(
    /** wire: `subscriptionId`. Watch subscription identifier. */
    val subscriptionId: String = "",
    /** wire: `sessionGeneration`. Decimal u64 string identifying the owning account session generation. */
    val sessionGeneration: String = "",
    /** wire: `mediaKey`. Normalized local media cache key. */
    val mediaKey: String = "",
    /** wire: `revision`. Monotonic decimal u64 commit revision for this watch. */
    val revision: String = "",
    /** wire: `entry`. Current surviving local cache entry, or null if absent. */
    val entry: MediaCacheEntry? = null,
)
