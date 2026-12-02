/** GENERATED. Do not edit by hand. */
import type { ConversationParticipant } from './conversation_participant';
import type { TimelineFreshness } from './timeline_freshness';

/** The locally projected participant, absent when the member is unknown to this account. */
export interface ConversationMemberResponse {
  /** wire: `member`.  */
  member?: ConversationParticipant;
  /** wire: `freshness`. Last completed synchronization checkpoint for this projection. */
  freshness: TimelineFreshness;
}
