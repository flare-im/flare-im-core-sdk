package com.flare.im.model.command

/** GENERATED. Do not edit by hand. */
/** message.action_availability request: the message plus the UI state Core cannot see. */
data class MessageActionAvailabilityRequest(
    /** wire: `messageId`. Client or server message id. */
    val messageId: String = "",
    /** wire: `multiSelectMode`. The timeline is in multi-select mode. */
    val multiSelectMode: Boolean = false,
    /** wire: `isPending`. The message is still waiting to be sent. */
    val isPending: Boolean = false,
    /** wire: `isFailed`. The send failed. */
    val isFailed: Boolean = false,
    /** wire: `isPinned`. The message is pinned in its conversation. */
    val isPinned: Boolean = false,
    /** wire: `isConnected`. The client is connected right now. */
    val isConnected: Boolean = false,
)
