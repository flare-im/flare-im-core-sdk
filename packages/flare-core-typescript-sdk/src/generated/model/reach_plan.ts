/** GENERATED. Do not edit by hand. */
import type { ReachLevel } from './reach_level';

/** What the platform should do to keep the app reachable in the background. */
export interface ReachPlan {
  /** wire: `backgroundLink`. Keep the resident background service running (start it again if the system refused or killed it). */
  backgroundLink: boolean;
  /** wire: `level`. Who alerts the user to a new message in the background. */
  level: ReachLevel;
  /** wire: `periodicCatchUp`. Schedule the periodic background task that catches up. */
  periodicCatchUp: boolean;
}
