/** GENERATED. Do not edit by hand. */

/** message.action_availability request: the message plus the UI state Core cannot see. */
export interface MessageActionAvailabilityRequest {
  /** wire: `messageId`. Client or server message id. */
  messageId: string;
  /** wire: `multiSelectMode`. The timeline is in multi-select mode. */
  multiSelectMode: boolean;
  /** wire: `isPending`. The message is still waiting to be sent. */
  isPending: boolean;
  /** wire: `isFailed`. The send failed. */
  isFailed: boolean;
  /** wire: `isPinned`. The message is pinned in its conversation. */
  isPinned: boolean;
  /** wire: `isConnected`. The client is connected right now. */
  isConnected: boolean;
}
