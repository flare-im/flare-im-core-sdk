package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Response fields for UserFileDownloadResult. */
data class UserFileDownloadResult(
    /** wire: `savedVia`.  */
    val savedVia: String? = null,
    /** wire: `path`.  */
    val path: String = "",
    /** wire: `directory`.  */
    val directory: String = "",
    /** wire: `fileName`.  */
    val fileName: String = "",
    /** wire: `sizeBytes`.  */
    val sizeBytes: Long = 0L,
    /** wire: `fromCache`.  */
    val fromCache: Boolean = false,
    /** wire: `downloadKey`.  */
    val downloadKey: String = "",
)
