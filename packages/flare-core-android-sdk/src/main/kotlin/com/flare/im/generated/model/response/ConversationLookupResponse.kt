package com.flare.im.model.response

import com.flare.im.model.entity.Conversation
import com.flare.im.model.entity.TimelineFreshness

/** GENERATED. Do not edit by hand. */
/** Conversation lookup and its local checkpoint. An absent conversation leaves the checkpoint available. */
data class ConversationLookupResponse(
    /** wire: `conversation`.  */
    val conversation: Conversation? = null,
    /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
    val freshness: TimelineFreshness,
)
