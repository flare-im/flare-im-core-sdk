// GENERATED. Do not edit by hand.
import { AttachmentPlanMessage } from './attachment_plan_message';
import { AttachmentRejection } from './attachment_rejection';

/** Validation and grouping for one preview. */
export interface AttachmentPlan {
  /** wire: `album`. Zero-based image positions in input order. */
  album: Array<number>;
  /** wire: `messages`. Standalone items in input order. */
  messages: Array<AttachmentPlanMessage>;
  /** wire: `rejected`. Rejections in input order. */
  rejected: Array<AttachmentRejection>;
}
