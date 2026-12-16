// GENERATED. Do not edit by hand.
import '../media/media_source_info.dart';

/// Audio message payload.
final class AudioContentPayload {
  /// wire: `audioId`. Uploaded audio id.
  final String? audioId;
  /// wire: `source`. Audio source.
  final MediaSourceInfo? source;
  /// wire: `durationMs`. Duration.
  final int? durationMs;
  /// wire: `localPath`. This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input.
  final String? localPath;

  const AudioContentPayload({
    this.audioId,
    this.source,
    this.durationMs,
    this.localPath,
  });
}
