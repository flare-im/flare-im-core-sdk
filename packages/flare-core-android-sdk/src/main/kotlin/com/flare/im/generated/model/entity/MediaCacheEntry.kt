package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** File cached on this device. Paths and updates are local to the active account. */
data class MediaCacheEntry(
    /** wire: `fileId`.  */
    val fileId: String = "",
    /** wire: `localPath`.  */
    val localPath: String = "",
    /** wire: `mimeType`.  */
    val mimeType: String = "",
    /** wire: `sizeBytes`.  */
    val sizeBytes: Long = 0L,
    /** wire: `updatedAtMs`.  */
    val updatedAtMs: Long = 0L,
)
