// GENERATED. Do not edit by hand.

/** Create a text message draft for a conversation. */
export interface CreateTextMessageRequest {
  /** wire: `conversationId`. Target conversation id. */
  conversationId: string;
  /** wire: `text`. Text body. */
  text: string;
  /** wire: `mentionUsers`. User ids mentioned in the text body; Core resolves @userId spans into typed mentions. */
  mentionUsers?: Array<string>;
  /** wire: `mentionAll`. Whether the message mentions every member of the conversation. */
  mentionAll?: boolean;
}
