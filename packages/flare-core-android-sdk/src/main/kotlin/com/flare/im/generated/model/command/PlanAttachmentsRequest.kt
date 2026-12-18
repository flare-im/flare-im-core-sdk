package com.flare.im.model.command

import com.flare.im.model.entity.AttachmentCandidate

/** GENERATED. Do not edit by hand. */
/** Attachment planning input. */
data class PlanAttachmentsRequest(
    /** wire: `candidates`. Empty returns empty groups. Positions from the tenth onwards are rejected. */
    val candidates: List<AttachmentCandidate> = emptyList(),
)
