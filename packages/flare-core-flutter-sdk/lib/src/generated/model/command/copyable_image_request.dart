// GENERATED. Do not edit by hand.

/// Selects one image from a locally visible message.
final class CopyableImageRequest {
  /// wire: `messageId`. Nonempty client or server ID, up to 128 UTF-8 bytes.
  final String messageId;
  /// wire: `imageIndex`. Zero-based album index; defaults to the first image.
  final int? imageIndex;
  /// wire: `quoted`. Defaults to false. When true, selects the quoted snapshot of a quote.
  final bool? quoted;

  const CopyableImageRequest({
    this.messageId = '',
    this.imageIndex,
    this.quoted,
  });
}
