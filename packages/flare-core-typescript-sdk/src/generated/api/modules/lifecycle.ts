/**
 * GENERATED. Do not edit by hand.
 *
 * Module API: `lifecycle` — Platform lifecycle signals the core needs (foreground and background, background wakes).
 */
import type { SetAppStateRequest, WakeRequest, WakeResult } from '../../model';

/** Platform lifecycle signals the core needs (foreground and background, background wakes). */
export interface LifecycleApi {
  /** setAppState maps to `flare_sdk_invoke_json`. Operation: `lifecycle.set_app_state`. */
  setAppState(request: SetAppStateRequest): Promise<void>;
  /** wake maps to `flare_sdk_invoke_json`. Operation: `lifecycle.wake`. */
  wake(request: WakeRequest): Promise<WakeResult>;
}
