/** GENERATED. Do not edit by hand. */
import type { UserRef } from './user_ref';

/** Identifies a member of a conversation in the active account's local projection. */
export interface ConversationMemberRequest {
  /** wire: `conversationId`.  */
  conversationId: string;
  /** wire: `user`.  */
  user: UserRef;
}
