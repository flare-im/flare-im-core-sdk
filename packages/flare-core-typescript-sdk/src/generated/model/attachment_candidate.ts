/** GENERATED. Do not edit by hand. */
import type { AttachmentSource } from './attachment_source';

/** One attachment in paste, drop or picker order. */
export interface AttachmentCandidate {
  /** wire: `name`. File name with no directory components. */
  name: string;
  /** wire: `mimeType`. Declared MIME; omitted, null and empty mean unknown. */
  mimeType?: string;
  /** wire: `sizeBytes`. Source size as a nonnegative safe JSON integer. */
  sizeBytes: number;
  /** wire: `headerBase64`. Leading bytes only, as standard padded base64. Include enough of the prefix to reach the image dimensions, up to 1 MiB. */
  headerBase64: string;
  /** wire: `source`. The host entry point that supplied the candidate. */
  source: AttachmentSource;
}
