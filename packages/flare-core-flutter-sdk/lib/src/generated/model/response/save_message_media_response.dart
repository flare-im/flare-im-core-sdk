// GENERATED. Do not edit by hand.
import '../entity/saved_media_file.dart';

/// media.save_message_media answer.
final class SaveMessageMediaResponse {
  /// wire: `saved`. One entry per saved file, in message order.
  final List<SavedMediaFile> saved;

  const SaveMessageMediaResponse({
    this.saved = const [],
  });
}
