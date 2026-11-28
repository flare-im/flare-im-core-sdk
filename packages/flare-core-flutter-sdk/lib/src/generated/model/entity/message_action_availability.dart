// GENERATED. Do not edit by hand.

/// The actions a message offers right now; all false for an unknown message.
final class MessageActionAvailability {
  /// wire: `canReply`. Whether reply is offered.
  final bool canReply;
  /// wire: `canForward`. Whether forward is offered.
  final bool canForward;
  /// wire: `canCopy`. Whether copy is offered.
  final bool canCopy;
  /// wire: `canEdit`. Whether edit is offered.
  final bool canEdit;
  /// wire: `canDelete`. Whether delete is offered.
  final bool canDelete;
  /// wire: `canRecall`. Whether recall is offered.
  final bool canRecall;
  /// wire: `canPin`. Whether pin is offered.
  final bool canPin;
  /// wire: `canUnpin`. Whether unpin is offered.
  final bool canUnpin;
  /// wire: `canReact`. Whether react is offered.
  final bool canReact;
  /// wire: `canMultiSelect`. Whether multiSelect is offered.
  final bool canMultiSelect;
  /// wire: `canSave`. Whether save is offered.
  final bool canSave;
  /// wire: `canResend`. Whether resend is offered.
  final bool canResend;

  const MessageActionAvailability({
    this.canReply = false,
    this.canForward = false,
    this.canCopy = false,
    this.canEdit = false,
    this.canDelete = false,
    this.canRecall = false,
    this.canPin = false,
    this.canUnpin = false,
    this.canReact = false,
    this.canMultiSelect = false,
    this.canSave = false,
    this.canResend = false,
  });
}
