// GENERATED. Do not edit by hand.
import { Conversation } from './conversation';
import { Message } from './message';
import { TimelineFreshness } from './timeline_freshness';

/** ConversationTimelineSnapshot */
export interface ConversationTimelineSnapshot {
  /** wire: `conversation`.  */
  conversation?: Conversation;
  /** wire: `freshness`. Last completed synchronization checkpoint for the conversation. */
  freshness: TimelineFreshness;
  /** wire: `hasMore`.  */
  hasMore: boolean;
  /** wire: `messages`.  */
  messages: Array<Message>;
}
