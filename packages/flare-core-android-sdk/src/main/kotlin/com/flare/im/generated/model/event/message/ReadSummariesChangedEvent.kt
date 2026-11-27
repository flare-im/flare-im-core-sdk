package com.flare.im.model.event.message

/** GENERATED. Do not edit by hand. */
/** Read summaries of your own messages in a group changed (message.read_summaries_changed). */
data class ReadSummariesChangedEvent(
    /** wire: `conversationId`. Conversation of the messages. */
    val conversationId: String = "",
    /** wire: `messageIds`. Server ids of the messages whose summary changed. */
    val messageIds: List<String> = emptyList(),
)
