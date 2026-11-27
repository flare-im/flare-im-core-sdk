package flare_core_harmony_cangjie_sdk.listener

import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
// Sync listener callbacks.
public interface SyncEventListener {
    // Server conversation or message sync started.
    func onSyncServerStart(event: SyncEvent): Unit
    // Server conversation or message sync finished.
    func onSyncServerFinish(event: SyncEvent): Unit
    // Server conversation or message sync failed.
    func onSyncServerFailed(event: SyncEvent): Unit
    // Server sync progress changed.
    func onSyncProgress(event: ProgressEvent): Unit
    // One task of a sync run completed.
    func onSyncTaskCompleted(event: SyncEvent): Unit
    // The state of a sync run changed.
    func onSyncStateChanged(event: SyncEvent): Unit
    // Events were dropped (droppedEvents) and the scope must be read again from the source.
    func onSyncResyncNeeded(event: SyncEvent): Unit
    // A sync run reached a readiness stage (LocalReady, ForegroundFresh, Converged or Degraded).
    func onSyncReadiness(event: SyncEvent): Unit
}
