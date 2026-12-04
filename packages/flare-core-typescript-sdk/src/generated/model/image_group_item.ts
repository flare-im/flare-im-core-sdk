/** GENERATED. Do not edit by hand. */
import type { MediaSource } from './media_source';

/** One image inside an image group. */
export interface ImageGroupItem {
  /** wire: `source`. Where the picture comes from; a local source is uploaded by message.send. */
  source: MediaSource;
  /** wire: `url`. Resolved URL. */
  url?: string;
  /** wire: `title`. Item title. */
  title?: string;
  /** wire: `width`. Width. */
  width?: number;
  /** wire: `height`. Height. */
  height?: number;
}
