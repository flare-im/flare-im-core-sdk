/** GENERATED. Do not edit by hand. */
import type { ReachCheck } from './reach_check';
import type { ReachLevel } from './reach_level';

/** How well the app can alert the user to new messages in the background, judged from what the engine and the platform know. */
export interface ReachDiagnosis {
  /** wire: `catchUpAlerts`. How many alerts background catch-up showed since the process started. */
  catchUpAlerts: number;
  /** wire: `checks`. The checks, worst first (`fail`, `warn`, `advice`, `ok`), then in a fixed order. */
  checks: ReachCheck[];
  /** wire: `lastAlertAtMs`. When the engine last showed a system notification since the process started (Unix milliseconds). */
  lastAlertAtMs?: number;
  /** wire: `lastRemotePushAtMs`. When the platform last handed the engine a remote push since the process started (Unix milliseconds). */
  lastRemotePushAtMs?: number;
  /** wire: `level`. Who alerts the user to a new message in the background. */
  level: ReachLevel;
  /** wire: `report`. A redacted report for support, as compact JSON (`schema` `flare.reach-diagnosis/v1`, at most 4 KiB): only enums, flags, counts, millisecond times and push channel names. The host copies it as is. */
  report: string;
  /** wire: `status`. The worst status among the checks (`ok`, `advice`, `warn` or `fail`); `ok` when there is none. */
  status: string;
}
