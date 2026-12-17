// GENERATED. Do not edit by hand.
import 'reach_level.dart';

/// What the platform should do to keep the app reachable in the background.
final class ReachPlan {
  /// wire: `backgroundLink`. Keep the resident background service running (start it again if the system refused or killed it).
  final bool backgroundLink;
  /// wire: `level`. Who alerts the user to a new message in the background.
  final ReachLevel level;
  /// wire: `periodicCatchUp`. Schedule the periodic background task that catches up.
  final bool periodicCatchUp;

  const ReachPlan({
    this.backgroundLink = false,
    required this.level,
    this.periodicCatchUp = false,
  });
}
