/** GENERATED. Do not edit by hand. */

/** Where a tapped notification leads; every field is absent when the payload is not for the current account. */
export interface NotificationTapResult {
  /** wire: `conversationId`. Conversation to open; absent for a personal notice from the user's inbox. */
  conversationId?: string;
  /** wire: `messageId`. Message to scroll to, when the payload named one. */
  messageId?: string;
  /** wire: `route`. Where the business wants the tap to lead (the payload's route); opaque to the engine. */
  route?: string;
  /** wire: `seq`. Conversation seq of that message. */
  seq?: number;
}
