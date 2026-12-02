// GENERATED. Do not edit by hand.
import { Conversation } from '../entity/conversation';
import { TimelineFreshness } from '../entity/timeline_freshness';

/** Conversation list response. */
export interface ListConversationsResponse {
  /** wire: `conversations`. Returned conversations. */
  conversations: Array<Conversation>;
  /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
  freshness: TimelineFreshness;
}
