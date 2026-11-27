/** GENERATED. Do not edit by hand. */
import type { EventCallback } from './common';
import type { ProgressEvent, SyncEvent } from '../model';

/** Sync listener callbacks. */
export interface SyncEventListener {
  /** Server conversation or message sync started. */
  onSyncServerStart?(event: SyncEvent): void;
  /** Server conversation or message sync finished. */
  onSyncServerFinish?(event: SyncEvent): void;
  /** Server conversation or message sync failed. */
  onSyncServerFailed?(event: SyncEvent): void;
  /** Server sync progress changed. */
  onSyncProgress?(event: ProgressEvent): void;
  /** One task of a sync run completed. */
  onSyncTaskCompleted?(event: SyncEvent): void;
  /** The state of a sync run changed. */
  onSyncStateChanged?(event: SyncEvent): void;
  /** Events were dropped (droppedEvents) and the scope must be read again from the source. */
  onSyncResyncNeeded?(event: SyncEvent): void;
  /** A sync run reached a readiness stage (LocalReady, ForegroundFresh, Converged or Degraded). */
  onSyncReadiness?(event: SyncEvent): void;
}
