package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** An attachment omitted from the plan. */
data class AttachmentRejection(
    /** wire: `index`. Zero-based candidate position. */
    val index: Int = 0,
    /** wire: `reasonCode`. Stable code: flare.media.attachment_too_large, flare.media.attachment_too_many_pixels, flare.media.attachment_type_unsupported, flare.media.attachment_count_exceeded, flare.media.attachment_empty, flare.media.attachment_name_invalid, or flare.media.attachment_name_duplicate. */
    val reasonCode: String = "",
    /** wire: `limit`. Maximum bytes, pixels or candidate count, in the unit implied by reasonCode. */
    val limit: Int? = null,
)
