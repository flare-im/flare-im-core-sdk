package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** One attachment in paste, drop or picker order. */
data class AttachmentCandidate(
    /** wire: `name`. File name with no directory components. */
    val name: String = "",
    /** wire: `mimeType`. Declared MIME; omitted, null and empty mean unknown. */
    val mimeType: String? = null,
    /** wire: `sizeBytes`. Source size as a nonnegative safe JSON integer. */
    val sizeBytes: Long = 0L,
    /** wire: `headerBase64`. Leading bytes only, as standard padded base64. Include enough of the prefix to reach the image dimensions, up to 1 MiB. */
    val headerBase64: String = "",
    /** wire: `source`. The host entry point that supplied the candidate. */
    val source: AttachmentSource,
)
