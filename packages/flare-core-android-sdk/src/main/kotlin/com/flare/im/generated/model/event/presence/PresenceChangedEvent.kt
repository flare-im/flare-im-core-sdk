package com.flare.im.model.event.presence

import com.flare.im.model.entity.PresenceDisplay

/** GENERATED. Do not edit by hand. */
/** Presence notification payload. */
data class PresenceChangedEvent(
    /** wire: `conversationId`. Conversation id when presence is scoped to a conversation. */
    val conversationId: String? = null,
    /** wire: `userId`. User id. */
    val userId: String = "",
    /** wire: `status`. Presence status. */
    val status: String = "",
    /** wire: `display`. Presence to show for the status, projected by the core with the presence.get rule: offline for offline or invisible, busy or away for that status, otherwise online. */
    val display: PresenceDisplay? = null,
    /** wire: `extra`. Opaque presence details. */
    val extra: Map<String, String> = emptyMap(),
)
