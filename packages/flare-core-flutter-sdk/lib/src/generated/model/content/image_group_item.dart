// GENERATED. Do not edit by hand.
import '../entity/media_source.dart';

/// One image inside an image group.
final class ImageGroupItem {
  /// wire: `source`. Where the picture comes from; a local source is uploaded by message.send.
  final MediaSource source;
  /// wire: `url`. Resolved URL.
  final String? url;
  /// wire: `title`. Item title.
  final String? title;
  /// wire: `width`. Width.
  final int? width;
  /// wire: `height`. Height.
  final int? height;

  const ImageGroupItem({
    required this.source,
    this.url,
    this.title,
    this.width,
    this.height,
  });
}
