/** GENERATED. Do not edit by hand. */
import type { Message } from './message';
import type { TimelineFreshness } from './timeline_freshness';

/** Message page response. */
export interface ListMessagesResponse {
  /** wire: `messages`. Returned messages. */
  messages: Message[];
  /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
  freshness: TimelineFreshness;
}
