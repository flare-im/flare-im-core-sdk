package com.flare.im.model.response

import com.flare.im.model.entity.ForwardRefusal

/** GENERATED. Do not edit by hand. */
/** message.forward answer. */
data class ForwardMessagesResponse(
    /** wire: `failedTargetIds`. Targets that did not get every record, in request order. */
    val failedTargetIds: List<String> = emptyList(),
    /** wire: `deliveredKeys`. Every record of this pick sent so far; pass back to retry. */
    val deliveredKeys: List<String> = emptyList(),
    /** wire: `refusal`. Set when Core refused some or all sources. */
    val refusal: ForwardRefusal? = null,
)
