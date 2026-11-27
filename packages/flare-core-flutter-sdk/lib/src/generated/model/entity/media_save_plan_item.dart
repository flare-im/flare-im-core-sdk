// GENERATED. Do not edit by hand.
import 'media_save_kind.dart';

/// One file a save to device takes: native hosts get it saved by media.save_message_media, the browser downloads url (or the address fileId resolves to) itself.
final class MediaSavePlanItem {
  /// wire: `fileId`. The stored file; when present the address is not used.
  final String? fileId;
  /// wire: `url`. A checked http(s) address, for media with no stored file.
  final String? url;
  /// wire: `fileName`. The name to save under: IMG_/VID_/AUD_ plus yyyyMMdd_HHmmss, or the sender's file name without folders.
  final String fileName;
  /// wire: `downloadKey`. The key the save is recorded under: fileId, else url.
  final String downloadKey;
  /// wire: `kind`. Picture, video, voice message or file.
  final MediaSaveKind kind;

  const MediaSavePlanItem({
    this.fileId,
    this.url,
    this.fileName = '',
    this.downloadKey = '',
    required this.kind,
  });
}
