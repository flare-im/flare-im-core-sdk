package com.flare.im.model.response

import com.flare.im.model.entity.TimelineFreshness

/** GENERATED. Do not edit by hand. */
/** Core-owned unread total for the conversations tab badge. */
data class ConversationTotalUnreadResponse(
    /** wire: `totalUnread`. Unread total across all conversations: archived ones count nothing, muted ones count only their mentions. */
    val totalUnread: Long = 0L,
    /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
    val freshness: TimelineFreshness,
)
