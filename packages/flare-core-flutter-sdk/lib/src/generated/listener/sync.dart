// GENERATED. Do not edit by hand.
import '../model/model.dart';

/// Sync listener callbacks.
abstract class SyncEventListener {
  const SyncEventListener();
  /// Server conversation or message sync started.
  void onSyncServerStart(SyncEvent event) {}
  /// Server conversation or message sync finished.
  void onSyncServerFinish(SyncEvent event) {}
  /// Server conversation or message sync failed.
  void onSyncServerFailed(SyncEvent event) {}
  /// Server sync progress changed.
  void onSyncProgress(ProgressEvent event) {}
  /// One task of a sync run completed.
  void onSyncTaskCompleted(SyncEvent event) {}
  /// The state of a sync run changed.
  void onSyncStateChanged(SyncEvent event) {}
  /// Events were dropped (droppedEvents) and the scope must be read again from the source.
  void onSyncResyncNeeded(SyncEvent event) {}
  /// A sync run reached a readiness stage (LocalReady, ForegroundFresh, Converged or Degraded).
  void onSyncReadiness(SyncEvent event) {}
}
