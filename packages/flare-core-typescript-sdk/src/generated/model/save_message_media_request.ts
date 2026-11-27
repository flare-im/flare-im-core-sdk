/** GENERATED. Do not edit by hand. */

/** media.save_message_media request. */
export interface SaveMessageMediaRequest {
  /** wire: `messageId`. The message (client or server id) whose media is saved. */
  messageId: string;
  /** wire: `imageIndex`. The picture of an album to save, by position; omitted saves every picture. */
  imageIndex?: number;
}
