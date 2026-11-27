// GENERATED. Do not edit by hand.

/** message.forward request. */
export interface ForwardMessagesRequest {
  /** wire: `targetIds`. Conversations to forward to, in order. */
  targetIds: Array<string>;
  /** wire: `sourceMessageIds`. The picked messages (client or server ids), in the order they go out. */
  sourceMessageIds: Array<string>;
  /** wire: `merge`. One merged record per target; false (default) forwards one record per message. */
  merge?: boolean;
  /** wire: `forwardTitle`. Title of a merged record; empty lets the kit name it. */
  forwardTitle?: string;
  /** wire: `deliveredKeys`. deliveredKeys of the previous answer for the same pick: those records are not sent again. */
  deliveredKeys?: Array<string>;
}
