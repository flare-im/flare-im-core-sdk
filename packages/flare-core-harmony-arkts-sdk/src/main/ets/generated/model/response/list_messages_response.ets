// GENERATED. Do not edit by hand.
import { Message } from '../entity/message';
import { TimelineFreshness } from '../entity/timeline_freshness';

/** Message page response. */
export interface ListMessagesResponse {
  /** wire: `messages`. Returned messages. */
  messages: Array<Message>;
  /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
  freshness: TimelineFreshness;
}
