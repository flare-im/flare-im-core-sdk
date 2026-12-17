/** GENERATED. Do not edit by hand. */

/** Facts the platform reports about keeping the app reachable in the background. A field left out keeps its last reported value; each starts as `false`. */
export interface ReachFacts {
  /** wire: `powerSaver`. The system power saver is on. */
  powerSaver?: boolean;
  /** wire: `residentRunning`. The resident background service is running now. */
  residentRunning?: boolean;
  /** wire: `residentSwitch`. The user's switch for the resident background service is on. */
  residentSwitch?: boolean;
}
