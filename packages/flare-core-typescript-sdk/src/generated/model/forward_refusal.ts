/** GENERATED. Do not edit by hand. */
import type { ForwardRefusalScope } from './forward_refusal_scope';

/** Core refused the forward; nothing was sent. */
export interface ForwardRefusal {
  /** wire: `scope`. some or all of the picked messages. */
  scope: ForwardRefusalScope;
  /** wire: `messageIds`. The refused messages as Core names them (server id, else client id). */
  messageIds: string[];
}
