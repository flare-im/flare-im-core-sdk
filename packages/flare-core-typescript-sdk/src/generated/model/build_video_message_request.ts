/** GENERATED. Do not edit by hand. */
import type { MediaSource } from './media_source';
import type { VideoContentPayload } from './video_content_payload';

/** Build a video message. */
export interface BuildVideoMessageRequest {
  /** wire: `conversationId`. Target conversation id. */
  conversationId: string;
  /** wire: `source`. Where the video comes from; a local source is uploaded by message.send. */
  source: MediaSource;
  /** wire: `payload`. Optional video payload. */
  payload?: VideoContentPayload;
}
