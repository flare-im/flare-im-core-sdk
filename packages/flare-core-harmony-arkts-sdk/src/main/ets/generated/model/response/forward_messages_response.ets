// GENERATED. Do not edit by hand.
import { ForwardRefusal } from '../entity/forward_refusal';

/** message.forward answer. */
export interface ForwardMessagesResponse {
  /** wire: `failedTargetIds`. Targets that did not get every record, in request order. */
  failedTargetIds: Array<string>;
  /** wire: `deliveredKeys`. Every record of this pick sent so far; pass back to retry. */
  deliveredKeys: Array<string>;
  /** wire: `refusal`. Set when Core refused some or all sources. */
  refusal?: ForwardRefusal;
}
