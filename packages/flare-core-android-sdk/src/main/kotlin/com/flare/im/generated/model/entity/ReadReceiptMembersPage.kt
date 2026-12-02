package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** One page of reader identifiers in ascending order, with availability and optional summary and cursor. */
data class ReadReceiptMembersPage(
    /** wire: `conversationId`.  */
    val conversationId: String = "",
    /** wire: `serverMsgId`.  */
    val serverMsgId: String = "",
    /** wire: `available`.  */
    val available: Boolean = false,
    /** wire: `summary`.  */
    val summary: MessageReadSummary? = null,
    /** wire: `userIds`.  */
    val userIds: List<String> = emptyList(),
    /** wire: `nextCursor`.  */
    val nextCursor: String? = null,
    /** wire: `hasMore`.  */
    val hasMore: Boolean = false,
)
