// GENERATED. Do not edit by hand.
import { AudioContentPayload } from '../../../content/audio_content_payload';
import { MediaSource } from '../../../entity/media_source';

/** Build an audio message. */
export interface BuildAudioMessageRequest {
  /** wire: `conversationId`. Target conversation id. */
  conversationId: string;
  /** wire: `source`. Where the audio or voice clip comes from; a local source is uploaded by message.send. */
  source: MediaSource;
  /** wire: `payload`. Optional audio payload. */
  payload?: AudioContentPayload;
}
