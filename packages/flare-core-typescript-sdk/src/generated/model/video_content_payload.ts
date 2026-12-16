/** GENERATED. Do not edit by hand. */
import type { MediaSourceInfo } from './media_source_info';

/** Video message payload. */
export interface VideoContentPayload {
  /** wire: `videoId`. Uploaded video id. */
  videoId?: string;
  /** wire: `source`. Video source. */
  source?: MediaSourceInfo;
  /** wire: `cover`. Cover image. */
  cover?: MediaSourceInfo;
  /** wire: `description`. Caption. */
  description?: string;
  /** wire: `localPath`. This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input. */
  localPath?: string;
}
