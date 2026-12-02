/** GENERATED. Do not edit by hand. */

/** Wait for the active sender's queued message with a bounded timeout in milliseconds. */
export interface ConfirmationRequest {
  /** wire: `conversationId`.  */
  conversationId: string;
  /** wire: `senderId`.  */
  senderId: string;
  /** wire: `clientMsgId`.  */
  clientMsgId: string;
  /** wire: `timeoutMs`.  */
  timeoutMs: number;
}
