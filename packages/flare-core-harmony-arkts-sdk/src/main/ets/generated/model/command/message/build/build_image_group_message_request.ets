// GENERATED. Do not edit by hand.
import { ImageGroupContentPayload } from '../../../content/image_group_content_payload';

/** Build an image group message. */
export interface BuildImageGroupMessageRequest {
  /** wire: `conversationId`. Target conversation id. */
  conversationId: string;
  /** wire: `payload`. Image group payload. */
  payload: ImageGroupContentPayload;
  /** wire: `sendOriginal`. Keep the picked bytes for every local picture in this album. Defaults to false. On send, supported pictures get dimensions and a blurhash. Animations and undecodable files always keep their original bytes. */
  sendOriginal?: boolean;
}
