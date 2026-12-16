package com.flare.im.model.command

/** GENERATED. Do not edit by hand. */
/** One remote push the platform push module received. */
data class HandleRemoteMessageRequest(
    /** wire: `budgetMs`. Background execution time the platform holds for this push, in milliseconds. Above zero the engine also wakes the link for one incremental sync within it; the answer never waits for that. */
    val budgetMs: Int? = null,
    /** wire: `payload`. The push payload flattened to strings (snake_case keys): uid, app_id, conversation_id, message_id, seq, collapse_id, thread_id, disposition, alert_class, count, badge, title, body, sound, vibrate, route. Keys the engine does not know are ignored. */
    val payload: Map<String, String> = emptyMap(),
    /** wire: `provider`. Push channel that delivered the message. */
    val provider: String = "",
)
