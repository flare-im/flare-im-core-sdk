/** GENERATED. Do not edit by hand. */
import type { MediaCacheWatchSnapshot } from './media_cache_watch_snapshot';

/** The latest snapshot above the requested revision, or null on wait timeout. */
export interface MediaCacheCommitWait {
  /** wire: `snapshot`. Updated watch snapshot when a newer commit landed, or null on timeout. */
  snapshot?: MediaCacheWatchSnapshot;
}
