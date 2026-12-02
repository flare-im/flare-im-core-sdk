/** GENERATED. Do not edit by hand. */

/** The local checkpoint for a user's presence in the current account session. */
export interface PresenceFreshness {
  /** wire: `localVersion`. Local projection version, absent until a hint or snapshot has arrived. */
  localVersion?: number;
  /** wire: `lastSyncedAt`. Unix milliseconds at which a complete presence snapshot was applied. */
  lastSyncedAt?: number;
  /** wire: `firstSyncComplete`. Whether the current cache entry has a complete presence snapshot. */
  firstSyncComplete: boolean;
}
