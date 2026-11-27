package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Unread state of one conversation row, projected by the core. */
data class ConversationUnreadState(
    /** wire: `unreadCount`. Unread messages. */
    val unreadCount: Map<String, Any?>,
    /** wire: `mentionCount`. Unread mentions of the current user. */
    val mentionCount: Map<String, Any?>,
    /** wire: `mentionMe`. Someone mentioned the current user: the mentionMe flag or a mention count above zero. */
    val mentionMe: Boolean = false,
    /** wire: `lastReadSeq`. Read position. */
    val lastReadSeq: Map<String, Any?>,
    /** wire: `maxSeq`. Latest conversation seq known locally. */
    val maxSeq: Map<String, Any?>,
    /** wire: `hasUnread`. unreadCount > 0. */
    val hasUnread: Boolean = false,
    /** wire: `needsAttention`. Unread messages remain and one of them mentions the current user. */
    val needsAttention: Boolean = false,
)
