// GENERATED. Do not edit by hand.

/** Read summaries of your own messages in a group changed (message.read_summaries_changed). */
export interface ReadSummariesChangedEvent {
  /** wire: `conversationId`. Conversation of the messages. */
  conversationId: string;
  /** wire: `messageIds`. Server ids of the messages whose summary changed. */
  messageIds: Array<string>;
}
