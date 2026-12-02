// GENERATED. Do not edit by hand.

/// Response fields for UserFileDownloadResult.
final class UserFileDownloadResult {
  /// wire: `savedVia`. 
  final String? savedVia;
  /// wire: `path`. 
  final String path;
  /// wire: `directory`. 
  final String directory;
  /// wire: `fileName`. 
  final String fileName;
  /// wire: `sizeBytes`. 
  final int sizeBytes;
  /// wire: `fromCache`. 
  final bool fromCache;
  /// wire: `downloadKey`. 
  final String downloadKey;

  const UserFileDownloadResult({
    this.savedVia,
    this.path = '',
    this.directory = '',
    this.fileName = '',
    this.sizeBytes = 0,
    this.fromCache = false,
    this.downloadKey = '',
  });
}
