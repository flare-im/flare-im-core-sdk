/** GENERATED. Do not edit by hand. */
import type { AttachmentPlanMessage } from './attachment_plan_message';
import type { AttachmentRejection } from './attachment_rejection';

/** Validation and grouping for one preview. */
export interface AttachmentPlan {
  /** wire: `album`. Zero-based image positions in input order. */
  album: number[];
  /** wire: `messages`. Standalone items in input order. */
  messages: AttachmentPlanMessage[];
  /** wire: `rejected`. Rejections in input order. */
  rejected: AttachmentRejection[];
}
