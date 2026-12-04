// GENERATED. Do not edit by hand.
import 'media_source_kind.dart';

/// Where the media of an outgoing message comes from. uploaded: the media service file id. path: a local file path (Unix, Windows or UNC). uri: a platform URI (file://, content://, ph://, assets-library://, rnfs://, wxfile://, uni://, asset://). blob: a browser blob: URL or a data:<mime>;name=<encoded name>;size=<bytes>;base64,... URL. Core never guesses the kind from the text.
final class MediaSource {
  /// wire: `kind`. Which kind of string value is.
  final MediaSourceKind kind;
  /// wire: `value`. The uploaded id, path, URI or URL.
  final String value;

  const MediaSource({
    required this.kind,
    this.value = '',
  });
}
