// GENERATED. Do not edit by hand.
import '../../../content/file_content_payload.dart';
import '../../../entity/media_source.dart';

/// Build a file message.
final class BuildFileMessageRequest {
  /// wire: `conversationId`. Target conversation id.
  final String conversationId;
  /// wire: `source`. Where the file comes from; a local source is uploaded by message.send.
  final MediaSource source;
  /// wire: `payload`. Optional file payload.
  final FileContentPayload? payload;

  const BuildFileMessageRequest({
    this.conversationId = '',
    required this.source,
    this.payload,
  });
}
