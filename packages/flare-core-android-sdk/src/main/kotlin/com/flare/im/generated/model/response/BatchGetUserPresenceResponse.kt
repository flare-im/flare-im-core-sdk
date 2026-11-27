package com.flare.im.model.response

import com.flare.im.model.entity.UserPresence

/** GENERATED. Do not edit by hand. */
/** Presence of the requested users, one entry per distinct requested id, in request order. */
data class BatchGetUserPresenceResponse(
    /** wire: `presences`. One entry per requested user. */
    val presences: List<UserPresence> = emptyList(),
)
