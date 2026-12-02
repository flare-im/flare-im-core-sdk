// GENERATED. Do not edit by hand.

/// Last successfully materialized synchronization checkpoint for this read scope.
final class TimelineFreshness {
  /// wire: `firstSyncComplete`. Whether the local projection has finished an initial synchronization.
  final bool firstSyncComplete;
  /// wire: `lastSyncedAt`. Time of the last completed synchronization, in Unix milliseconds.
  final int? lastSyncedAt;
  /// wire: `localVersion`. Local checkpoint version (summary watermark for home, sequence for a conversation).
  final int? localVersion;

  const TimelineFreshness({
    this.firstSyncComplete = false,
    this.lastSyncedAt,
    this.localVersion,
  });
}
