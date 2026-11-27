/** GENERATED. Do not edit by hand. */
import type { MediaSaveKind } from './media_save_kind';

/** One file a save to device takes: native hosts get it saved by media.save_message_media, the browser downloads url (or the address fileId resolves to) itself. */
export interface MediaSavePlanItem {
  /** wire: `fileId`. The stored file; when present the address is not used. */
  fileId?: string;
  /** wire: `url`. A checked http(s) address, for media with no stored file. */
  url?: string;
  /** wire: `fileName`. The name to save under: IMG_/VID_/AUD_ plus yyyyMMdd_HHmmss, or the sender's file name without folders. */
  fileName: string;
  /** wire: `downloadKey`. The key the save is recorded under: fileId, else url. */
  downloadKey: string;
  /** wire: `kind`. Picture, video, voice message or file. */
  kind: MediaSaveKind;
}
