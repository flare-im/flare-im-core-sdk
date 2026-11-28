package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Structured rejection the server attached to a failed send ACK. */
data class SendErrorDetail(
    /** wire: `code`. Server error code. */
    val code: Int = 0,
    /** wire: `reason`. Machine-readable reason, e.g. a PreSend rejection code. */
    val reason: String = "",
    /** wire: `message`. Human-readable message. */
    val message: String = "",
    /** wire: `track`. Trace id for support; may be empty. */
    val track: String = "",
)
