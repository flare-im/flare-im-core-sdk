/** GENERATED. Do not edit by hand. */

/** The actions a message offers right now; all false for an unknown message. */
export interface MessageActionAvailability {
  /** wire: `canReply`. Whether reply is offered. */
  canReply: boolean;
  /** wire: `canForward`. Whether forward is offered. */
  canForward: boolean;
  /** wire: `canCopy`. Whether copy is offered. */
  canCopy: boolean;
  /** wire: `canEdit`. Whether edit is offered. */
  canEdit: boolean;
  /** wire: `canDelete`. Whether delete is offered. */
  canDelete: boolean;
  /** wire: `canRecall`. Whether recall is offered. */
  canRecall: boolean;
  /** wire: `canPin`. Whether pin is offered. */
  canPin: boolean;
  /** wire: `canUnpin`. Whether unpin is offered. */
  canUnpin: boolean;
  /** wire: `canReact`. Whether react is offered. */
  canReact: boolean;
  /** wire: `canMultiSelect`. Whether multiSelect is offered. */
  canMultiSelect: boolean;
  /** wire: `canSave`. Whether save is offered. */
  canSave: boolean;
  /** wire: `canResend`. Whether resend is offered. */
  canResend: boolean;
}
