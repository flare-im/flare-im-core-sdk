// GENERATED. Do not edit by hand.

/// Server-assigned media identifier, original metadata and optional public access URLs.
final class MediaUploadResponse {
  /// wire: `fileId`. 
  final String fileId;
  /// wire: `fileName`. 
  final String fileName;
  /// wire: `mimeType`. 
  final String mimeType;
  /// wire: `size`. 
  final int size;
  /// wire: `url`. 
  final String? url;
  /// wire: `cdnUrl`. 
  final String? cdnUrl;

  const MediaUploadResponse({
    this.fileId = '',
    this.fileName = '',
    this.mimeType = '',
    this.size = 0,
    this.url,
    this.cdnUrl,
  });
}
