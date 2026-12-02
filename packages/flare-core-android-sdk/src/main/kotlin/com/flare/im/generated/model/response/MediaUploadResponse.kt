package com.flare.im.model.response

/** GENERATED. Do not edit by hand. */
/** Server-assigned media identifier, original metadata and optional public access URLs. */
data class MediaUploadResponse(
    /** wire: `fileId`.  */
    val fileId: String = "",
    /** wire: `fileName`.  */
    val fileName: String = "",
    /** wire: `mimeType`.  */
    val mimeType: String = "",
    /** wire: `size`.  */
    val size: Long = 0L,
    /** wire: `url`.  */
    val url: String? = null,
    /** wire: `cdnUrl`.  */
    val cdnUrl: String? = null,
)
