package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** One standalone video or file. */
data class AttachmentPlanMessage(
    /** wire: `index`. Zero-based candidate position. */
    val index: Int = 0,
    /** wire: `kind`. Whether to send the item as a video or a file. */
    val kind: AttachmentMessageKind,
)
