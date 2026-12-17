/**
 * GENERATED. Do not edit by hand.
 *
 * Module API: `lifecycle` — Platform lifecycle signals the core needs (foreground and background, background wakes, background reach).
 */
import type { ReachFacts, ReachPlan, SetAppStateRequest, WakeRequest, WakeResult } from '../../model';

/** Platform lifecycle signals the core needs (foreground and background, background wakes, background reach). */
export interface LifecycleApi {
  /** setAppState maps to `flare_sdk_invoke_json`. Operation: `lifecycle.set_app_state`. */
  setAppState(request: SetAppStateRequest): Promise<void>;
  /** wake maps to `flare_sdk_invoke_json`. Operation: `lifecycle.wake`. */
  wake(request: WakeRequest): Promise<WakeResult>;
  /** reportReachFacts maps to `flare_sdk_invoke_json`. Operation: `lifecycle.report_reach_facts`. */
  reportReachFacts(request: ReachFacts): Promise<ReachPlan>;
}
