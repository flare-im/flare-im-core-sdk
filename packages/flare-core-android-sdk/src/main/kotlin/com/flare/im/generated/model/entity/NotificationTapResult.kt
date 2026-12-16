package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Where a tapped notification leads; every field is absent when the payload is not for the current account. */
data class NotificationTapResult(
    /** wire: `conversationId`. Conversation to open; absent for a personal notice from the user's inbox. */
    val conversationId: String? = null,
    /** wire: `messageId`. Message to scroll to, when the payload named one. */
    val messageId: String? = null,
    /** wire: `route`. Where the business wants the tap to lead (the payload's route); opaque to the engine. */
    val route: String? = null,
    /** wire: `seq`. Conversation seq of that message. */
    val seq: Long? = null,
)
