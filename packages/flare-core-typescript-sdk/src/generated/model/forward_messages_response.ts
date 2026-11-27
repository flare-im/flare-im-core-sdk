/** GENERATED. Do not edit by hand. */
import type { ForwardRefusal } from './forward_refusal';

/** message.forward answer. */
export interface ForwardMessagesResponse {
  /** wire: `failedTargetIds`. Targets that did not get every record, in request order. */
  failedTargetIds: string[];
  /** wire: `deliveredKeys`. Every record of this pick sent so far; pass back to retry. */
  deliveredKeys: string[];
  /** wire: `refusal`. Set when Core refused some or all sources. */
  refusal?: ForwardRefusal;
}
