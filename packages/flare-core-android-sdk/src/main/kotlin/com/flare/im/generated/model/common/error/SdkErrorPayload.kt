package com.flare.im.model.common.error

import com.flare.im.model.entity.MessageSendFailureKind

/** GENERATED. Do not edit by hand. */
/** Stable error payload used by lifecycle and async notification failures. */
data class SdkErrorPayload(
    /** wire: `code`. Stable machine-readable error code. */
    val code: String = "",
    /** wire: `machineReason`. Server's typed reason (ErrorDetail.reason, e.g. a PreSend rejection code); empty or absent for local failures. */
    val machineReason: String? = null,
    /** wire: `message`. Human-readable error message. */
    val message: String = "",
    /** wire: `operation`. Operation that failed. */
    val operation: String? = null,
    /** wire: `retryable`. Whether retrying may succeed. */
    val retryable: Boolean? = null,
    /** wire: `details`. Opaque diagnostic details. */
    val details: Map<String, String> = emptyMap(),
    /** wire: `kind`. Send failures only (message.send_failed): notConnected (nothing reached the server, safe to send again once connected), unknown (the server may have it; confirm through sync first), rejected (refused by the server or a local check). The kit picks the words. */
    val kind: MessageSendFailureKind? = null,
)
