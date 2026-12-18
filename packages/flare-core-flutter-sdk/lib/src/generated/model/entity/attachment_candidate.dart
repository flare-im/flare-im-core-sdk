// GENERATED. Do not edit by hand.
import 'attachment_source.dart';

/// One attachment in paste, drop or picker order.
final class AttachmentCandidate {
  /// wire: `name`. File name with no directory components.
  final String name;
  /// wire: `mimeType`. Declared MIME; omitted, null and empty mean unknown.
  final String? mimeType;
  /// wire: `sizeBytes`. Source size as a nonnegative safe JSON integer.
  final int sizeBytes;
  /// wire: `headerBase64`. Leading bytes only, as standard padded base64. Include enough of the prefix to reach the image dimensions, up to 1 MiB.
  final String headerBase64;
  /// wire: `source`. The host entry point that supplied the candidate.
  final AttachmentSource source;

  const AttachmentCandidate({
    this.name = '',
    this.mimeType,
    this.sizeBytes = 0,
    this.headerBase64 = '',
    required this.source,
  });
}
