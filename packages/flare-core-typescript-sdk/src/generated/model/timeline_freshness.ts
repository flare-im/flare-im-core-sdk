/** GENERATED. Do not edit by hand. */

/** Last successfully materialized synchronization checkpoint for this read scope. */
export interface TimelineFreshness {
  /** wire: `firstSyncComplete`. Whether the local projection has finished an initial synchronization. */
  firstSyncComplete: boolean;
  /** wire: `lastSyncedAt`. Time of the last completed synchronization, in Unix milliseconds. */
  lastSyncedAt?: number;
  /** wire: `localVersion`. Local checkpoint version (summary watermark for home, sequence for a conversation). */
  localVersion?: number;
}
