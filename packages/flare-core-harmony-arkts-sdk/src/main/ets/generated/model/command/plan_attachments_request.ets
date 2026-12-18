// GENERATED. Do not edit by hand.
import { AttachmentCandidate } from '../entity/attachment_candidate';

/** Attachment planning input. */
export interface PlanAttachmentsRequest {
  /** wire: `candidates`. Empty returns empty groups. Positions from the tenth onwards are rejected. */
  candidates: Array<AttachmentCandidate>;
}
