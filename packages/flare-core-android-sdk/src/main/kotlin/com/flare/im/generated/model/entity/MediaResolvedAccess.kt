package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Local cache location or a short-lived remote access URL. */
data class MediaResolvedAccess(
    /** wire: `source`.  */
    val source: String = "",
    /** wire: `localPath`.  */
    val localPath: String? = null,
    /** wire: `remote`.  */
    val remote: MediaAccessUrl? = null,
)
