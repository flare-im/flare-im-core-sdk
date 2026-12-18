/** GENERATED. Do not edit by hand. */

/** Selects one image from a locally visible message. */
export interface CopyableImageRequest {
  /** wire: `messageId`. Nonempty client or server ID, up to 128 UTF-8 bytes. */
  messageId: string;
  /** wire: `imageIndex`. Zero-based album index; defaults to the first image. */
  imageIndex?: number;
  /** wire: `quoted`. Defaults to false. When true, selects the quoted snapshot of a quote. */
  quoted?: boolean;
}
