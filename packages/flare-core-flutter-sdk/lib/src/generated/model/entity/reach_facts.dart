// GENERATED. Do not edit by hand.

/// Facts the platform reports about keeping the app reachable in the background. A field left out keeps its last reported value; each starts as `false`.
final class ReachFacts {
  /// wire: `powerSaver`. The system power saver is on.
  final bool? powerSaver;
  /// wire: `residentRunning`. The resident background service is running now.
  final bool? residentRunning;
  /// wire: `residentSwitch`. The user's switch for the resident background service is on.
  final bool? residentSwitch;

  const ReachFacts({
    this.powerSaver,
    this.residentRunning,
    this.residentSwitch,
  });
}
