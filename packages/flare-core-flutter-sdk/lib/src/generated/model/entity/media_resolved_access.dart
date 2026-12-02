// GENERATED. Do not edit by hand.
import 'media_access_url.dart';

/// Local cache location or a short-lived remote access URL.
final class MediaResolvedAccess {
  /// wire: `source`. 
  final String source;
  /// wire: `localPath`. 
  final String? localPath;
  /// wire: `remote`. 
  final MediaAccessUrl? remote;

  const MediaResolvedAccess({
    this.source = '',
    this.localPath,
    this.remote,
  });
}
