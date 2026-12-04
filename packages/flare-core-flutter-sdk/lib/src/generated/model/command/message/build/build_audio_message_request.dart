// GENERATED. Do not edit by hand.
import '../../../content/audio_content_payload.dart';
import '../../../entity/media_source.dart';

/// Build an audio message.
final class BuildAudioMessageRequest {
  /// wire: `conversationId`. Target conversation id.
  final String conversationId;
  /// wire: `source`. Where the audio or voice clip comes from; a local source is uploaded by message.send.
  final MediaSource source;
  /// wire: `payload`. Optional audio payload.
  final AudioContentPayload? payload;

  const BuildAudioMessageRequest({
    this.conversationId = '',
    required this.source,
    this.payload,
  });
}
