package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Unread state of one conversation row, projected by the core. */
data class ConversationUnreadState(
    /** wire: `unreadCount`. Unread messages. */
    val unreadCount: Int = 0,
    /** wire: `mentionCount`. Unread mentions of the current user. */
    val mentionCount: Int = 0,
    /** wire: `mentionMe`. Someone mentioned the current user: the mentionMe flag or a mention count above zero. */
    val mentionMe: Boolean = false,
    /** wire: `lastReadSeq`. Read position. */
    val lastReadSeq: Long = 0L,
    /** wire: `maxSeq`. Latest conversation seq known locally. */
    val maxSeq: Long = 0L,
    /** wire: `hasUnread`. unreadCount > 0. */
    val hasUnread: Boolean = false,
    /** wire: `needsAttention`. Unread messages remain and one of them mentions the current user. */
    val needsAttention: Boolean = false,
)
