// GENERATED. Do not edit by hand.
import '../entity/attachment_candidate.dart';

/// Attachment planning input.
final class PlanAttachmentsRequest {
  /// wire: `candidates`. Empty returns empty groups. Positions from the tenth onwards are rejected.
  final List<AttachmentCandidate> candidates;

  const PlanAttachmentsRequest({
    this.candidates = const [],
  });
}
