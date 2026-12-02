/** GENERATED. Do not edit by hand. */
import type { MediaAccessUrl } from './media_access_url';

/** Local cache location or a short-lived remote access URL. */
export interface MediaResolvedAccess {
  /** wire: `source`.  */
  source: string;
  /** wire: `localPath`.  */
  localPath?: string;
  /** wire: `remote`.  */
  remote?: MediaAccessUrl;
}
