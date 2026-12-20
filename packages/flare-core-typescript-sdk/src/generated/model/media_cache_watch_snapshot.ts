/** GENERATED. Do not edit by hand. */
import type { MediaCacheEntry } from './media_cache_entry';

/** One account session's local media key at a monotonic commit revision. sessionGeneration and revision are decimal u64 strings. A null entry means no indexed file currently survives. */
export interface MediaCacheWatchSnapshot {
  /** wire: `subscriptionId`. Watch subscription identifier. */
  subscriptionId: string;
  /** wire: `sessionGeneration`. Decimal u64 string identifying the owning account session generation. */
  sessionGeneration: string;
  /** wire: `mediaKey`. Normalized local media cache key. */
  mediaKey: string;
  /** wire: `revision`. Monotonic decimal u64 commit revision for this watch. */
  revision: string;
  /** wire: `entry`. Current surviving local cache entry, or null if absent. */
  entry?: MediaCacheEntry;
}
