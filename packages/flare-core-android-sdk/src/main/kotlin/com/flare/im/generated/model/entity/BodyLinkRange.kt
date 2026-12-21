package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** UTF-16 code units within the referenced text field. */
data class BodyLinkRange(
    /** wire: `start`. Zero-based offset from the start of the text field. */
    val start: Int = 0,
    /** wire: `length`. Number of UTF-16 code units in the link span. */
    val length: Int = 0,
)
