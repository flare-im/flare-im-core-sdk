// GENERATED. Do not edit by hand.
import { SavedMediaFile } from '../entity/saved_media_file';

/** media.save_message_media answer. */
export interface SaveMessageMediaResponse {
  /** wire: `saved`. One entry per saved file, in message order. */
  saved: Array<SavedMediaFile>;
}
