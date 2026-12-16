/** GENERATED. Do not edit by hand. */

/** File message payload. */
export interface FileContentPayload {
  /** wire: `fileId`. Uploaded file id. */
  fileId?: string;
  /** wire: `name`. Display name. */
  name?: string;
  /** wire: `url`. Download URL. */
  url?: string;
  /** wire: `mimeType`. MIME type. */
  mimeType?: string;
  /** wire: `size`. Byte size. */
  size?: number;
  /** wire: `localPath`. This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input. */
  localPath?: string;
}
