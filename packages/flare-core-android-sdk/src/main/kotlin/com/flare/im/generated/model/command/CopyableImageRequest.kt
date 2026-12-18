package com.flare.im.model.command

/** GENERATED. Do not edit by hand. */
/** Selects one image from a locally visible message. */
data class CopyableImageRequest(
    /** wire: `messageId`. Nonempty client or server ID, up to 128 UTF-8 bytes. */
    val messageId: String = "",
    /** wire: `imageIndex`. Zero-based album index; defaults to the first image. */
    val imageIndex: Int? = null,
    /** wire: `quoted`. Defaults to false. When true, selects the quoted snapshot of a quote. */
    val quoted: Boolean? = null,
)
