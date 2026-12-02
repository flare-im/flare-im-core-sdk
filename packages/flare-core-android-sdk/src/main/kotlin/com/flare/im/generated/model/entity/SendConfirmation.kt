package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Persisted carries the server ID and conversation sequence; failed carries the terminal reason. JavaScript adapters reject a sequence outside the safe integer range. */
data class SendConfirmation(
    /** wire: `state`.  */
    val state: SendConfirmationState,
    /** wire: `serverId`.  */
    val serverId: String? = null,
    /** wire: `conversationSeq`.  */
    val conversationSeq: Long? = null,
    /** wire: `reason`.  */
    val reason: String? = null,
)
