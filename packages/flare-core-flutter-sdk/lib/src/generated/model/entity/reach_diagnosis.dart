// GENERATED. Do not edit by hand.
import 'reach_check.dart';
import 'reach_level.dart';

/// How well the app can alert the user to new messages in the background, judged from what the engine and the platform know.
final class ReachDiagnosis {
  /// wire: `catchUpAlerts`. How many alerts background catch-up showed since the process started.
  final int catchUpAlerts;
  /// wire: `checks`. The checks, worst first (`fail`, `warn`, `advice`, `ok`), then in a fixed order.
  final List<ReachCheck> checks;
  /// wire: `lastAlertAtMs`. When the engine last showed a system notification since the process started (Unix milliseconds).
  final int? lastAlertAtMs;
  /// wire: `lastRemotePushAtMs`. When the platform last handed the engine a remote push since the process started (Unix milliseconds).
  final int? lastRemotePushAtMs;
  /// wire: `level`. Who alerts the user to a new message in the background.
  final ReachLevel level;
  /// wire: `report`. A redacted report for support, as compact JSON (`schema` `flare.reach-diagnosis/v1`, at most 4 KiB): only enums, flags, counts, millisecond times and push channel names. The host copies it as is.
  final String report;
  /// wire: `status`. The worst status among the checks (`ok`, `advice`, `warn` or `fail`); `ok` when there is none.
  final String status;

  const ReachDiagnosis({
    this.catchUpAlerts = 0,
    this.checks = const [],
    this.lastAlertAtMs,
    this.lastRemotePushAtMs,
    required this.level,
    this.report = '',
    this.status = '',
  });
}
