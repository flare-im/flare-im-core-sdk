// GENERATED. Do not edit by hand.
import '../model/model.dart';

/// Connection listener callbacks.
abstract class ConnectionEventListener {
  const ConnectionEventListener();
  /// The connection status changed (connection://status). Replace the held status whole and hand it to the Kit ConnectionNotice unchanged.
  void onConnectionStatusChanged(ConnectionStatus event) {}
  /// The coarse sync state hint of the connection changed (connection.sync_state_changed).
  void onConnectionSyncStateChanged(ConnectionSyncStateEvent event) {}
  /// The core estimated the server clock for the first time, or the estimate moved by a second or more (connection.server_clock). Use it instead of polling connection.get_server_clock.
  void onServerClockChanged(ServerClockResponse event) {}
}
