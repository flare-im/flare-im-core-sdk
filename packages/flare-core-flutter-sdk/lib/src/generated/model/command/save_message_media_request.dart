// GENERATED. Do not edit by hand.

/// media.save_message_media request.
final class SaveMessageMediaRequest {
  /// wire: `messageId`. The message (client or server id) whose media is saved.
  final String messageId;
  /// wire: `imageIndex`. The picture of an album to save, by position; omitted saves every picture.
  final int? imageIndex;
  /// wire: `targetDirectory`. For saveMessageMedia only: an existing absolute writable native directory, fixed for this call. Omit to use the user's download location and record the saved path.
  final String? targetDirectory;

  const SaveMessageMediaRequest({
    this.messageId = '',
    this.imageIndex,
    this.targetDirectory,
  });
}
