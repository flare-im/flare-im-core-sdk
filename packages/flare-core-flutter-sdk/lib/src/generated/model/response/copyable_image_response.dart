// GENERATED. Do not edit by hand.

/// One prepared PNG.
final class CopyableImageResponse {
  /// wire: `pngBase64`. Standard padded base64 encoding of a PNG. For animated GIF the PNG is its first frame.
  final String pngBase64;
  /// wire: `width`. PNG width in pixels.
  final int width;
  /// wire: `height`. PNG height in pixels.
  final int height;

  const CopyableImageResponse({
    this.pngBase64 = '',
    this.width = 0,
    this.height = 0,
  });
}
