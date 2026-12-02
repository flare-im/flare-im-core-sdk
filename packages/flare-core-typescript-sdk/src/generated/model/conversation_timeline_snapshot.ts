/** GENERATED. Do not edit by hand. */
import type { Conversation } from './conversation';
import type { Message } from './message';
import type { TimelineFreshness } from './timeline_freshness';

/** ConversationTimelineSnapshot */
export interface ConversationTimelineSnapshot {
  /** wire: `conversation`.  */
  conversation?: Conversation;
  /** wire: `freshness`. Last completed synchronization checkpoint for the conversation. */
  freshness: TimelineFreshness;
  /** wire: `hasMore`.  */
  hasMore: boolean;
  /** wire: `messages`.  */
  messages: Message[];
}
