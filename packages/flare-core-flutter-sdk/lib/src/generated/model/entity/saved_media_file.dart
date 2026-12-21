// GENERATED. Do not edit by hand.

/// Where one saved file landed.
final class SavedMediaFile {
  /// wire: `path`. The saved file (absolute path).
  final String path;
  /// wire: `directory`. The folder it is in.
  final String directory;
  /// wire: `fileName`. The name it was saved under (a number is added when the name was taken).
  final String fileName;
  /// wire: `sizeBytes`. Size of the saved file.
  final int sizeBytes;
  /// wire: `fromCache`. Copied from the local media cache instead of downloaded.
  final bool fromCache;
  /// wire: `downloadKey`. The transfer key. Saves to the user's download location also record the saved path under this key.
  final String downloadKey;

  const SavedMediaFile({
    this.path = '',
    this.directory = '',
    this.fileName = '',
    this.sizeBytes = 0,
    this.fromCache = false,
    this.downloadKey = '',
  });
}
