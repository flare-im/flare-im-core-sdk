/** GENERATED. Do not edit by hand. */

/** media.save_message_media request. */
export interface SaveMessageMediaRequest {
  /** wire: `messageId`. The message (client or server id) whose media is saved. */
  messageId: string;
  /** wire: `imageIndex`. The picture of an album to save, by position; omitted saves every picture. */
  imageIndex?: number;
  /** wire: `targetDirectory`. For saveMessageMedia only: an existing absolute writable native directory, fixed for this call. Omit to use the user's download location and record the saved path. */
  targetDirectory?: string;
}
