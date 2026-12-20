// GENERATED. Do not edit by hand.

/// Wait for a strictly higher local commit revision. Re-reads the registered key only. A null snapshot means no newer revision arrived in 15 seconds; continue with the same afterRevision. Commits can coalesce.
final class WaitMediaCacheCommitRequest {
  /// wire: `subscriptionId`. Watch subscription identifier returned by watchCache.
  final String subscriptionId;
  /// wire: `afterRevision`. Decimal u64 string of the last observed revision.
  final String afterRevision;

  const WaitMediaCacheCommitRequest({
    this.subscriptionId = '',
    this.afterRevision = '',
  });
}
