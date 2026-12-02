/** GENERATED. Do not edit by hand. */
import type { SendConfirmationState } from './send_confirmation_state';

/** Persisted carries the server ID and conversation sequence; failed carries the terminal reason. JavaScript adapters reject a sequence outside the safe integer range. */
export interface SendConfirmation {
  /** wire: `state`.  */
  state: SendConfirmationState;
  /** wire: `serverId`.  */
  serverId?: string;
  /** wire: `conversationSeq`.  */
  conversationSeq?: number;
  /** wire: `reason`.  */
  reason?: string;
}
