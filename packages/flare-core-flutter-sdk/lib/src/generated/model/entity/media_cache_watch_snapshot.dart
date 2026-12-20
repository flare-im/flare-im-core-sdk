// GENERATED. Do not edit by hand.
import 'media_cache_entry.dart';

/// One account session's local media key at a monotonic commit revision. sessionGeneration and revision are decimal u64 strings. A null entry means no indexed file currently survives.
final class MediaCacheWatchSnapshot {
  /// wire: `subscriptionId`. Watch subscription identifier.
  final String subscriptionId;
  /// wire: `sessionGeneration`. Decimal u64 string identifying the owning account session generation.
  final String sessionGeneration;
  /// wire: `mediaKey`. Normalized local media cache key.
  final String mediaKey;
  /// wire: `revision`. Monotonic decimal u64 commit revision for this watch.
  final String revision;
  /// wire: `entry`. Current surviving local cache entry, or null if absent.
  final MediaCacheEntry? entry;

  const MediaCacheWatchSnapshot({
    this.subscriptionId = '',
    this.sessionGeneration = '',
    this.mediaKey = '',
    this.revision = '',
    this.entry,
  });
}
