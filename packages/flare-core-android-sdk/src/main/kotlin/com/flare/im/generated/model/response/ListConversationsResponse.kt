package com.flare.im.model.response

import com.flare.im.model.entity.Conversation
import com.flare.im.model.entity.TimelineFreshness

/** GENERATED. Do not edit by hand. */
/** Conversation list response. */
data class ListConversationsResponse(
    /** wire: `conversations`. Returned conversations. */
    val conversations: List<Conversation> = emptyList(),
    /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
    val freshness: TimelineFreshness,
)
