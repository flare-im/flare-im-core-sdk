package com.flare.im.model.response

import com.flare.im.model.entity.ConversationParticipant
import com.flare.im.model.entity.TimelineFreshness

/** GENERATED. Do not edit by hand. */
/** The locally projected participant, absent when the member is unknown to this account. */
data class ConversationMemberResponse(
    /** wire: `member`.  */
    val member: ConversationParticipant? = null,
    /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
    val freshness: TimelineFreshness,
)
