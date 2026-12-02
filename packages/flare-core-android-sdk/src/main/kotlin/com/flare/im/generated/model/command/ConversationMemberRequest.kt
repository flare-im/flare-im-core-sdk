package com.flare.im.model.command

import com.flare.im.model.entity.UserRef

/** GENERATED. Do not edit by hand. */
/** Identifies a member of a conversation in the active account's local projection. */
data class ConversationMemberRequest(
    /** wire: `conversationId`.  */
    val conversationId: String = "",
    /** wire: `user`.  */
    val user: UserRef,
)
