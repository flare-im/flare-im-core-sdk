/** GENERATED. Do not edit by hand. */
import type { AttachmentMessageKind } from './attachment_message_kind';

/** One standalone video or file. */
export interface AttachmentPlanMessage {
  /** wire: `index`. Zero-based candidate position. */
  index: number;
  /** wire: `kind`. Whether to send the item as a video or a file. */
  kind: AttachmentMessageKind;
}
