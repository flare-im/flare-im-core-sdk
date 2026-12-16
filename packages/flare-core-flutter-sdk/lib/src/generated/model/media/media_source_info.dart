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
  });
}
