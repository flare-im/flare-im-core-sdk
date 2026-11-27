package com.flare.im.model.command

/** GENERATED. Do not edit by hand. */
/** message.forward request. */
data class ForwardMessagesRequest(
    /** wire: `targetIds`. Conversations to forward to, in order. */
    val targetIds: List<String> = emptyList(),
    /** wire: `sourceMessageIds`. The picked messages (client or server ids), in the order they go out. */
    val sourceMessageIds: List<String> = emptyList(),
    /** wire: `merge`. One merged record per target; false (default) forwards one record per message. */
    val merge: Boolean? = null,
    /** wire: `forwardTitle`. Title of a merged record; empty lets the kit name it. */
    val forwardTitle: String? = null,
    /** wire: `deliveredKeys`. deliveredKeys of the previous answer for the same pick: those records are not sent again. */
    val deliveredKeys: List<String>? = null,
)
