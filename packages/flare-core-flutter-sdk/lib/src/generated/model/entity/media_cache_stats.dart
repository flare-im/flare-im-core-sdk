// GENERATED. Do not edit by hand.

/// Local cache inventory, including the effective capacity limit in bytes.
final class MediaCacheStats {
  /// wire: `effectiveRoot`. 
  final String effectiveRoot;
  /// wire: `defaultRoot`. 
  final String defaultRoot;
  /// wire: `maxBytes`. 
  final int maxBytes;
  /// wire: `maxBytesIsDefault`. 
  final bool maxBytesIsDefault;
  /// wire: `totalBytes`. 
  final int totalBytes;
  /// wire: `entryCount`. 
  final int entryCount;
  /// wire: `cacheApiAvailable`. 
  final bool? cacheApiAvailable;

  const MediaCacheStats({
    this.effectiveRoot = '',
    this.defaultRoot = '',
    this.maxBytes = 0,
    this.maxBytesIsDefault = false,
    this.totalBytes = 0,
    this.entryCount = 0,
    this.cacheApiAvailable,
  });
}
