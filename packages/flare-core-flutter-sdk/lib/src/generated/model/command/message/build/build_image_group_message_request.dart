// GENERATED. Do not edit by hand.
import '../../../content/image_group_content_payload.dart';

/// Build an image group message.
final class BuildImageGroupMessageRequest {
  /// wire: `conversationId`. Target conversation id.
  final String conversationId;
  /// wire: `payload`. Image group payload.
  final ImageGroupContentPayload payload;
  /// wire: `sendOriginal`. Keep the picked bytes for every local picture in this album. Defaults to false. On send, supported pictures get dimensions and a blurhash. Animations and undecodable files always keep their original bytes.
  final bool? sendOriginal;

  const BuildImageGroupMessageRequest({
    this.conversationId = '',
    required this.payload,
    this.sendOriginal,
  });
}
