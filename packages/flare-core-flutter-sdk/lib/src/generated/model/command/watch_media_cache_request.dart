// GENERATED. Do not edit by hand.

/// Local observation of one stable same-origin public cache URL. Registers before reading the initial snapshot; does not fetch. Keep the subscription ID and revision on this account session only.
final class WatchMediaCacheRequest {
  /// wire: `url`. Stable same-origin public media URL to observe in the local cache.
  final String url;

  const WatchMediaCacheRequest({
    this.url = '',
  });
}
