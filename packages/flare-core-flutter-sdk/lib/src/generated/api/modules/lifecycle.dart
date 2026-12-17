// GENERATED. Do not edit by hand.
// Module API: `lifecycle` — Platform lifecycle signals the core needs (foreground and background, background wakes, background reach).
import '../../model/model.dart';

/// Platform lifecycle signals the core needs (foreground and background, background wakes, background reach).
abstract interface class LifecycleApi {
  /// setAppState maps to `flare_sdk_invoke_json` via `contract-invoke-json`. Operation: `lifecycle.set_app_state`.
  Future<void> setAppState(SetAppStateRequest request);
  /// wake maps to `flare_sdk_invoke_json` via `contract-invoke-json`. Operation: `lifecycle.wake`.
  Future<WakeResult> wake(WakeRequest request);
  /// reportReachFacts maps to `flare_sdk_invoke_json` via `contract-invoke-json`. Operation: `lifecycle.report_reach_facts`.
  Future<ReachPlan> reportReachFacts(ReachFacts request);
}
