// GENERATED. Do not edit by hand.
import { Message } from '../entity/message';
import { TimelineFreshness } from '../entity/timeline_freshness';

/** A local message lookup and its checkpoint. Missing or ambiguous messages leave the checkpoint available. */
export interface MessageLookupResponse {
  /** wire: `message`.  */
  message?: Message;
  /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
  freshness: TimelineFreshness;
}
