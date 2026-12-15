/** GENERATED. Do not edit by hand. */
import type { MediaUploadPurpose } from './media_upload_purpose';

/** Optional upload options. Omitted chunkSize defaults to 256 KiB; omitted purpose defaults to general. options may contain purpose alone. No arbitrary Public access flag exists. */
export interface MediaUploadOptions {
  /** wire: `transferId`.  */
  transferId?: string;
  /** wire: `chunkSize`. Optional positive part size, in bytes; absent preserves the existing default. */
  chunkSize?: number;
  /** wire: `purpose`. Only avatar publishes a stable public URL. For private image use the returned fileId. */
  purpose?: MediaUploadPurpose;
}
