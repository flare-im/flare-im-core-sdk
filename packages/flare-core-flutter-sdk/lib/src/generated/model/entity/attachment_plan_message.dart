// GENERATED. Do not edit by hand.
import 'attachment_message_kind.dart';

/// One standalone video or file.
final class AttachmentPlanMessage {
  /// wire: `index`. Zero-based candidate position.
  final int index;
  /// wire: `kind`. Whether to send the item as a video or a file.
  final AttachmentMessageKind kind;

  const AttachmentPlanMessage({
    this.index = 0,
    required this.kind,
  });
}
