// GENERATED. Do not edit by hand.
import { ConversationParticipant } from '../entity/conversation_participant';
import { TimelineFreshness } from '../entity/timeline_freshness';

/** The locally projected participant, absent when the member is unknown to this account. */
export interface ConversationMemberResponse {
  /** wire: `member`.  */
  member?: ConversationParticipant;
  /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
  freshness: TimelineFreshness;
}
