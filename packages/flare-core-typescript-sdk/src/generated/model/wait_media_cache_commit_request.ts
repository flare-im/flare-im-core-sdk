/** GENERATED. Do not edit by hand. */

/** Wait for a strictly higher local commit revision. Re-reads the registered key only. A null snapshot means no newer revision arrived in 15 seconds; continue with the same afterRevision. Commits can coalesce. */
export interface WaitMediaCacheCommitRequest {
  /** wire: `subscriptionId`. Watch subscription identifier returned by watchCache. */
  subscriptionId: string;
  /** wire: `afterRevision`. Decimal u64 string of the last observed revision. */
  afterRevision: string;
}
