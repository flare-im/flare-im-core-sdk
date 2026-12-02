// GENERATED. Do not edit by hand.

/// The local checkpoint for a user's presence in the current account session.
final class PresenceFreshness {
  /// wire: `localVersion`. Local projection version, absent until a hint or snapshot has arrived.
  final int? localVersion;
  /// wire: `lastSyncedAt`. Unix milliseconds at which a complete presence snapshot was applied.
  final int? lastSyncedAt;
  /// wire: `firstSyncComplete`. Whether the current cache entry has a complete presence snapshot.
  final bool firstSyncComplete;

  const PresenceFreshness({
    this.localVersion,
    this.lastSyncedAt,
    this.firstSyncComplete = false,
  });
}
