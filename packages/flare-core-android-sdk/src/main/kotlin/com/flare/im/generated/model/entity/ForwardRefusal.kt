package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Core refused the forward; nothing was sent. */
data class ForwardRefusal(
    /** wire: `scope`. some or all of the picked messages. */
    val scope: ForwardRefusalScope,
    /** wire: `messageIds`. The refused messages as Core names them (server id, else client id). */
    val messageIds: List<String> = emptyList(),
)
