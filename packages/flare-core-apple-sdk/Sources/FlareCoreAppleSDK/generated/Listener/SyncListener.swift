import Foundation

/// GENERATED. Do not edit by hand.
/// Sync listener callbacks.
public protocol SyncEventListener: AnyObject {
    /// Server conversation or message sync started.
    func onSyncServerStart(_ event: SyncEvent)
    /// Server conversation or message sync finished.
    func onSyncServerFinish(_ event: SyncEvent)
    /// Server conversation or message sync failed.
    func onSyncServerFailed(_ event: SyncEvent)
    /// Server sync progress changed.
    func onSyncProgress(_ event: ProgressEvent)
    /// One task of a sync run completed.
    func onSyncTaskCompleted(_ event: SyncEvent)
    /// The state of a sync run changed.
    func onSyncStateChanged(_ event: SyncEvent)
    /// Events were dropped (droppedEvents) and the scope must be read again from the source.
    func onSyncResyncNeeded(_ event: SyncEvent)
    /// A sync run reached a readiness stage (LocalReady, ForegroundFresh, Converged or Degraded).
    func onSyncReadiness(_ event: SyncEvent)
}

public extension SyncEventListener {
    func onSyncServerStart(_ event: SyncEvent) {}
    func onSyncServerFinish(_ event: SyncEvent) {}
    func onSyncServerFailed(_ event: SyncEvent) {}
    func onSyncProgress(_ event: ProgressEvent) {}
    func onSyncTaskCompleted(_ event: SyncEvent) {}
    func onSyncStateChanged(_ event: SyncEvent) {}
    func onSyncResyncNeeded(_ event: SyncEvent) {}
    func onSyncReadiness(_ event: SyncEvent) {}
}
