/** GENERATED. Do not edit by hand. */

/** One prepared PNG. */
export interface CopyableImageResponse {
  /** wire: `pngBase64`. Standard padded base64 encoding of a PNG. For animated GIF the PNG is its first frame. */
  pngBase64: string;
  /** wire: `width`. PNG width in pixels. */
  width: number;
  /** wire: `height`. PNG height in pixels. */
  height: number;
}
