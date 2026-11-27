/** GENERATED. Do not edit by hand. */

/** A custom domain event in a conversation (message.custom). */
export interface MessageCustomEvent {
  /** wire: `conversationId`. Conversation the event belongs to. */
  conversationId: string;
  /** wire: `namespace`. Business namespace of the event. */
  namespace: string;
  /** wire: `name`. Event name inside the namespace. */
  name: string;
  /** wire: `version`. Event version tag; absent when the sender gave none. */
  version?: string;
  /** wire: `payload`. Event payload bytes, base64 (standard alphabet, padded). */
  payload: string;
  /** wire: `attributes`. String attributes the sender attached. */
  attributes: Record<string, string>;
}
