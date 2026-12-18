// GENERATED. Do not edit by hand.

/// An attachment omitted from the plan.
final class AttachmentRejection {
  /// wire: `index`. Zero-based candidate position.
  final int index;
  /// wire: `reasonCode`. Stable code: flare.media.attachment_too_large, flare.media.attachment_too_many_pixels, flare.media.attachment_type_unsupported, flare.media.attachment_count_exceeded, flare.media.attachment_empty, flare.media.attachment_name_invalid, or flare.media.attachment_name_duplicate.
  final String reasonCode;
  /// wire: `limit`. Maximum bytes, pixels or candidate count, in the unit implied by reasonCode.
  final int? limit;

  const AttachmentRejection({
    this.index = 0,
    this.reasonCode = '',
    this.limit,
  });
}
