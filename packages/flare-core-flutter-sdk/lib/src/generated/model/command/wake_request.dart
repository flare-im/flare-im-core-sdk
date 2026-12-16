// GENERATED. Do not edit by hand.

/// A short span of CPU time the platform got in the background (an Android alarm).
final class WakeRequest {
  /// wire: `budgetMs`. How long the platform holds the device awake, in milliseconds; the engine uses at most 30000 of it.
  final int budgetMs;

  const WakeRequest({
    this.budgetMs = 0,
  });
}
