// GENERATED. Do not edit by hand.
import 'attachment_plan_message.dart';
import 'attachment_rejection.dart';

/// Validation and grouping for one preview.
final class AttachmentPlan {
  /// wire: `album`. Zero-based image positions in input order.
  final List<int> album;
  /// wire: `messages`. Standalone items in input order.
  final List<AttachmentPlanMessage> messages;
  /// wire: `rejected`. Rejections in input order.
  final List<AttachmentRejection> rejected;

  const AttachmentPlan({
    this.album = const [],
    this.messages = const [],
    this.rejected = const [],
  });
}
