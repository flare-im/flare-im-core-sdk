// GENERATED. Do not edit by hand.
import { Conversation } from '../entity/conversation';
import { TimelineFreshness } from '../entity/timeline_freshness';

/** Conversation lookup and its local checkpoint. An absent conversation leaves the checkpoint available. */
export interface ConversationLookupResponse {
  /** wire: `conversation`.  */
  conversation?: Conversation;
  /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
  freshness: TimelineFreshness;
}
