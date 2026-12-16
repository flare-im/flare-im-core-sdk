// GENERATED. Do not edit by hand.
import { ImageContentPayload } from '../../../content/image_content_payload';
import { MediaSource } from '../../../entity/media_source';

/** Build an image message. */
export interface BuildImageMessageRequest {
  /** wire: `conversationId`. Target conversation id. */
  conversationId: string;
  /** wire: `source`. Where the image comes from; a local source is uploaded by message.send. */
  source: MediaSource;
  /** wire: `payload`. Optional rich image payload for UI preview. */
  payload?: ImageContentPayload;
  /** wire: `sendOriginal`. Send the picture as it was picked (「原图」). Without it message.send uploads a JPEG thumbnail (long edge 800) and the picture compressed to a long edge of at most 2560, and fills width, height and blurhash. */
  sendOriginal?: boolean;
}
