/** GENERATED. Do not edit by hand. */

/** Server-assigned media identifier, original metadata and optional public access URLs. */
export interface MediaUploadResponse {
  /** wire: `fileId`.  */
  fileId: string;
  /** wire: `fileName`.  */
  fileName: string;
  /** wire: `mimeType`.  */
  mimeType: string;
  /** wire: `size`.  */
  size: number;
  /** wire: `url`.  */
  url?: string;
  /** wire: `cdnUrl`.  */
  cdnUrl?: string;
}
