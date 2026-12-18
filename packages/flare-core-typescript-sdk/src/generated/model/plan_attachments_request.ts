/** GENERATED. Do not edit by hand. */
import type { AttachmentCandidate } from './attachment_candidate';

/** Attachment planning input. */
export interface PlanAttachmentsRequest {
  /** wire: `candidates`. Empty returns empty groups. Positions from the tenth onwards are rejected. */
  candidates: AttachmentCandidate[];
}
