/** GENERATED. Do not edit by hand. */
import type { ImageContentPayload } from './image_content_payload';
import type { MediaSource } from './media_source';

/** Build an image message. */
export interface BuildImageMessageRequest {
  /** wire: `conversationId`. Target conversation id. */
  conversationId: string;
  /** wire: `source`. Where the image comes from; a local source is uploaded by message.send. */
  source: MediaSource;
  /** wire: `payload`. Optional rich image payload for UI preview. */
  payload?: ImageContentPayload;
}
