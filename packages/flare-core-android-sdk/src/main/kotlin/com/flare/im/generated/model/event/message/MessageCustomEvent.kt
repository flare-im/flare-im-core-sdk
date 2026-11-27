package com.flare.im.model.event.message

/** GENERATED. Do not edit by hand. */
/** A custom domain event in a conversation (message.custom). */
data class MessageCustomEvent(
    /** wire: `conversationId`. Conversation the event belongs to. */
    val conversationId: String = "",
    /** wire: `namespace`. Business namespace of the event. */
    val namespace: String = "",
    /** wire: `name`. Event name inside the namespace. */
    val name: String = "",
    /** wire: `version`. Event version tag; absent when the sender gave none. */
    val version: String? = null,
    /** wire: `payload`. Event payload bytes, base64 (standard alphabet, padded). */
    val payload: String = "",
    /** wire: `attributes`. String attributes the sender attached. */
    val attributes: Map<String, String> = emptyMap(),
)
