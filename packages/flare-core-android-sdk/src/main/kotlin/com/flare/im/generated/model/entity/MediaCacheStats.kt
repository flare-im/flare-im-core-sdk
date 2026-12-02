package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Local cache inventory, including the effective capacity limit in bytes. */
data class MediaCacheStats(
    /** wire: `effectiveRoot`.  */
    val effectiveRoot: String = "",
    /** wire: `defaultRoot`.  */
    val defaultRoot: String = "",
    /** wire: `maxBytes`.  */
    val maxBytes: Long = 0L,
    /** wire: `maxBytesIsDefault`.  */
    val maxBytesIsDefault: Boolean = false,
    /** wire: `totalBytes`.  */
    val totalBytes: Long = 0L,
    /** wire: `entryCount`.  */
    val entryCount: Long = 0L,
    /** wire: `cacheApiAvailable`.  */
    val cacheApiAvailable: Boolean? = null,
)
