/** GENERATED. Do not edit by hand. */
import type { Conversation } from './conversation';
import type { TimelineFreshness } from './timeline_freshness';

/** Conversation list response. */
export interface ListConversationsResponse {
  /** wire: `conversations`. Returned conversations. */
  conversations: Conversation[];
  /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
  freshness: TimelineFreshness;
}
