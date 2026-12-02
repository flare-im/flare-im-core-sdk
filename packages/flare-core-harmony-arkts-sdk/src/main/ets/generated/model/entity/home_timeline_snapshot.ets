// GENERATED. Do not edit by hand.
import { Conversation } from './conversation';
import { TimelineFreshness } from './timeline_freshness';
import { TimelineSyncState } from './timeline_sync_state';

/** HomeTimelineSnapshot */
export interface HomeTimelineSnapshot {
  /** wire: `conversations`.  */
  conversations: Array<Conversation>;
  /** wire: `freshness`. Last completed synchronization checkpoint for the home timeline. */
  freshness: TimelineFreshness;
  /** wire: `syncState`.  */
  syncState: TimelineSyncState;
  /** wire: `totalUnread`. Unread total across all conversations, not only the returned ones (the rule of `conversation.total_unread`). */
  totalUnread: number;
}
