/** GENERATED. Do not edit by hand. */
import type { MediaSourceInfo } from './media_source_info';

/** Audio message payload. */
export interface AudioContentPayload {
  /** wire: `audioId`. Uploaded audio id. */
  audioId?: string;
  /** wire: `source`. Audio source. */
  source?: MediaSourceInfo;
  /** wire: `durationMs`. Duration. */
  durationMs?: number;
  /** wire: `localPath`. This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input. */
  localPath?: string;
}
