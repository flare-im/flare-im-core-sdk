// GENERATED. Do not edit by hand.
import 'media_upload_purpose.dart';

/// Optional upload options. Omitted chunkSize defaults to 256 KiB; omitted purpose defaults to general. options may contain purpose alone. No arbitrary Public access flag exists.
final class MediaUploadOptions {
  /// wire: `transferId`. 
  final String? transferId;
  /// wire: `chunkSize`. Optional positive part size, in bytes; absent preserves the existing default.
  final int? chunkSize;
  /// wire: `purpose`. Only avatar publishes a stable public URL. For private image use the returned fileId.
  final MediaUploadPurpose? purpose;

  const MediaUploadOptions({
    this.transferId,
    this.chunkSize,
    this.purpose,
  });
}
