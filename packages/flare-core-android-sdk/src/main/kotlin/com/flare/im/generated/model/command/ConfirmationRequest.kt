package com.flare.im.model.command

/** GENERATED. Do not edit by hand. */
/** Wait for the active sender's queued message with a bounded timeout in milliseconds. */
data class ConfirmationRequest(
    /** wire: `conversationId`.  */
    val conversationId: String = "",
    /** wire: `senderId`.  */
    val senderId: String = "",
    /** wire: `clientMsgId`.  */
    val clientMsgId: String = "",
    /** wire: `timeoutMs`.  */
    val timeoutMs: Long = 0L,
)
