package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** A user's presence as the core reads it. */
data class UserPresence(
    /** wire: `userId`. User id. */
    val userId: String = "",
    /** wire: `isOnline`. Whether any device is online. */
    val isOnline: Boolean = false,
    /** wire: `status`. Status the user set (online, busy, away, offline, invisible). */
    val status: String = "",
    /** wire: `lastSeenMs`. Last time seen (ms); 0 when never seen. */
    val lastSeenMs: Map<String, Any?>,
    /** wire: `devices`. Online devices. */
    val devices: List<DevicePresence> = emptyList(),
    /** wire: `display`. Presence to show, projected by the core: busy or away while online with that status, otherwise online; offline when seen before; absent for a user never seen. */
    val display: PresenceDisplay? = null,
)
