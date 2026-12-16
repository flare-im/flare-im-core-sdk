// GENERATED. Do not edit by hand.

/// Image/video/audio/file source descriptor (uuid, url, dimensions).
final class MediaSourceInfo {
  /// wire: `uuid`. Stable media uuid.
  final String? uuid;
  /// wire: `imageId`. Image id when applicable.
  final String? imageId;
  /// wire: `url`. Resolved URL.
  final String? url;
  /// wire: `mimeType`. MIME type.
  final String? mimeType;
  /// wire: `size`. Byte size.
  final int? size;
  /// wire: `width`. Width in pixels.
  final int? width;
  /// wire: `height`. Height in pixels.
  final int? height;
  /// wire: `blurhash`. Blurhash placeholder for image previews.
  final String? blurhash;
  /// wire: `durationMs`. Duration for audio/video.
  final int? durationMs;
  /// wire: `localPath`. This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input.
  final String? localPath;
  /// wire: `placeholderDataUrl`. The picture's blurhash decoded by the core into a tiny data:image/bmp;base64 picture (16 px on the long edge, shaped like width x height): draw it stretched and smoothed until the picture loads. Written by the core when it reads a message; absent without a blurhash. Never sent or accepted on input.
  final String? placeholderDataUrl;

  const MediaSourceInfo({
    this.uuid,
    this.imageId,
    this.url,
    this.mimeType,
    this.size,
    this.width,
    this.height,
    this.blurhash,
    this.durationMs,
    this.localPath,
    this.placeholderDataUrl,
  });
}
