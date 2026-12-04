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

  const BuildImageMessageRequest({
    this.conversationId = '',
    required this.source,
    this.payload,
  });
}
