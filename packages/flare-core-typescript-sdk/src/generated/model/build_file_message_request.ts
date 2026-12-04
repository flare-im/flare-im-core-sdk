/** GENERATED. Do not edit by hand. */
import type { FileContentPayload } from './file_content_payload';
import type { MediaSource } from './media_source';

/** Build a file message. */
export interface BuildFileMessageRequest {
  /** wire: `conversationId`. Target conversation id. */
  conversationId: string;
  /** wire: `source`. Where the file comes from; a local source is uploaded by message.send. */
  source: MediaSource;
  /** wire: `payload`. Optional file payload. */
  payload?: FileContentPayload;
}
