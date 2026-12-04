// GENERATED. Do not edit by hand.
import '../../../entity/media_source.dart';
import '../../../content/video_content_payload.dart';

/// Build a video message.
final class BuildVideoMessageRequest {
  /// wire: `conversationId`. Target conversation id.
  final String conversationId;
  /// wire: `source`. Where the video comes from; a local source is uploaded by message.send.
  final MediaSource source;
  /// wire: `payload`. Optional video payload.
  final VideoContentPayload? payload;

  const BuildVideoMessageRequest({
    this.conversationId = '',
    required this.source,
    this.payload,
  });
}
