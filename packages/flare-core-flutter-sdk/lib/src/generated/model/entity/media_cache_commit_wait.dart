// GENERATED. Do not edit by hand.
import 'media_cache_watch_snapshot.dart';

/// The latest snapshot above the requested revision, or null on wait timeout.
final class MediaCacheCommitWait {
  /// wire: `snapshot`. Updated watch snapshot when a newer commit landed, or null on timeout.
  final MediaCacheWatchSnapshot? snapshot;

  const MediaCacheCommitWait({
    this.snapshot,
  });
}
