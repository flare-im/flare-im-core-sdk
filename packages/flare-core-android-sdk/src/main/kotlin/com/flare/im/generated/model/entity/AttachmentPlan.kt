package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Validation and grouping for one preview. */
data class AttachmentPlan(
    /** wire: `album`. Zero-based image positions in input order. */
    val album: List<Int> = emptyList(),
    /** wire: `messages`. Standalone items in input order. */
    val messages: List<AttachmentPlanMessage> = emptyList(),
    /** wire: `rejected`. Rejections in input order. */
    val rejected: List<AttachmentRejection> = emptyList(),
)
