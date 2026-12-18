package com.flare.im.model.response

/** GENERATED. Do not edit by hand. */
/** One prepared PNG. */
data class CopyableImageResponse(
    /** wire: `pngBase64`. Standard padded base64 encoding of a PNG. For animated GIF the PNG is its first frame. */
    val pngBase64: String = "",
    /** wire: `width`. PNG width in pixels. */
    val width: Int = 0,
    /** wire: `height`. PNG height in pixels. */
    val height: Int = 0,
)
