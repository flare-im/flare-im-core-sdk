// GENERATED. Do not edit by hand.

/// Device facts only the platform can read, sent with `diagnostics.reach`. Every field is optional: a check whose fact is missing is left out. Unknown fields and values outside a field's set are refused.
final class ReachDiagnosisRequest {
  /// wire: `autoStartSettings`. The device has a vendor auto-start settings page (Android).
  final bool? autoStartSettings;
  /// wire: `backgroundRestricted`. The system restricts the app in the background (Android).
  final bool? backgroundRestricted;
  /// wire: `batteryExempt`. The app is exempt from battery optimization (Android).
  final bool? batteryExempt;
  /// wire: `lastExit`. Why the system last ended the app's process (Android): `userRequested` (a force stop or a swipe from recents), `lowMemory` or `other`.
  final String? lastExit;
  /// wire: `lastExitAtMs`. When that happened, in Unix milliseconds.
  final int? lastExitAtMs;
  /// wire: `notificationPermission`. Whether the user allows notifications: `granted`, `denied`, `notDetermined` or `unsupported`. Desktop and web rely on it; on a phone the engine's own permission decides and this only tells a user never asked from one who refused.
  final String? notificationPermission;
  /// wire: `standbyBucket`. The app standby bucket (Android): `active`, `workingSet`, `frequent`, `rare` or `restricted`.
  final String? standbyBucket;

  const ReachDiagnosisRequest({
    this.autoStartSettings,
    this.backgroundRestricted,
    this.batteryExempt,
    this.lastExit,
    this.lastExitAtMs,
    this.notificationPermission,
    this.standbyBucket,
  });
}
