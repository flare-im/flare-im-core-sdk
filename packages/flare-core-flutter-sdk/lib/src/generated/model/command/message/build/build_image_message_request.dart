// GENERATED. Do not edit by hand.
import '../../../content/image_content_payload.dart';
import '../../../entity/media_source.dart';

/// Build an image message.
final class BuildImageMessageRequest {
  /// wire: `conversationId`. Target conversation id.
  final String conversationId;
  /// wire: `source`. Where the image comes from; a local source is uploaded by message.send.
  final MediaSource source;
  /// wire: `payload`. Optional rich image payload for UI preview.
  final ImageContentPayload? payload;
  /// wire: `sendOriginal`. Send the picture as it was picked (「原图」). Without it message.send uploads a JPEG thumbnail (long edge 800) and the picture compressed to a long edge of at most 2560, and fills width, height and blurhash.
  final bool? sendOriginal;

  const BuildImageMessageRequest({
    this.conversationId = '',
    required this.source,
    this.payload,
    this.sendOriginal,
  });
}
