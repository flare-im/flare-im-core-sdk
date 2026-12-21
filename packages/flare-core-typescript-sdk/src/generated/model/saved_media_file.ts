/** GENERATED. Do not edit by hand. */

/** Where one saved file landed. */
export interface SavedMediaFile {
  /** wire: `path`. The saved file (absolute path). */
  path: string;
  /** wire: `directory`. The folder it is in. */
  directory: string;
  /** wire: `fileName`. The name it was saved under (a number is added when the name was taken). */
  fileName: string;
  /** wire: `sizeBytes`. Size of the saved file. */
  sizeBytes: number;
  /** wire: `fromCache`. Copied from the local media cache instead of downloaded. */
  fromCache: boolean;
  /** wire: `downloadKey`. The transfer key. Saves to the user's download location also record the saved path under this key. */
  downloadKey: string;
}
