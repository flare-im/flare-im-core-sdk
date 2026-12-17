// GENERATED. Do not edit by hand.
import { MessageContentType } from '../common/enums/message_content_type';

/** Decoded content envelope. Type-specific payload lives in `data` until per-content models are generated. */
export interface MessageContent {
  /** wire: `contentType`. Content discriminator. */
  contentType: MessageContentType;
  /** wire: `data`. Content payload object. An image_group may have sparse thumbnails. Each entry has an imageIndex (zero-based in images) and a thumbnail with the picture metadata and its independent file id. */
  data: Record<string, Object>;
}
