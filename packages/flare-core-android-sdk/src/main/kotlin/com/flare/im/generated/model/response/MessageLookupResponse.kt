package com.flare.im.model.response

import com.flare.im.model.entity.Message
import com.flare.im.model.entity.TimelineFreshness

/** GENERATED. Do not edit by hand. */
/** A local message lookup and its checkpoint. Missing or ambiguous messages leave the checkpoint available. */
data class MessageLookupResponse(
    /** wire: `message`.  */
    val message: Message? = null,
    /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
    val freshness: TimelineFreshness,
)
