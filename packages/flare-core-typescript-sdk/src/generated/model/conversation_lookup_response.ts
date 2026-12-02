/** GENERATED. Do not edit by hand. */
import type { Conversation } from './conversation';
import type { TimelineFreshness } from './timeline_freshness';

/** Conversation lookup and its local checkpoint. An absent conversation leaves the checkpoint available. */
export interface ConversationLookupResponse {
  /** wire: `conversation`.  */
  conversation?: Conversation;
  /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
  freshness: TimelineFreshness;
}
