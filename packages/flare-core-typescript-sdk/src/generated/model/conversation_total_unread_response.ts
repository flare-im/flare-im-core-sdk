/** GENERATED. Do not edit by hand. */
import type { TimelineFreshness } from './timeline_freshness';

/** Core-owned unread total for the conversations tab badge. */
export interface ConversationTotalUnreadResponse {
  /** wire: `totalUnread`. Unread total across all conversations: archived ones count nothing, muted ones count only their mentions. */
  totalUnread: number;
  /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
  freshness: TimelineFreshness;
}
