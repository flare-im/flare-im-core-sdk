package flare_core_harmony_cangjie_sdk.listener

import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
// Connection listener callbacks.
public interface ConnectionEventListener {
    // The connection status changed (connection://status). Replace the held status whole and hand it to the Kit ConnectionNotice unchanged.
    func onConnectionStatusChanged(event: ConnectionStatus): Unit
    // The coarse sync state hint of the connection changed (connection.sync_state_changed).
    func onConnectionSyncStateChanged(event: ConnectionSyncStateEvent): Unit
    // The core estimated the server clock for the first time, or the estimate moved by a second or more (connection.server_clock). Use it instead of polling connection.get_server_clock.
    func onServerClockChanged(event: ServerClockResponse): Unit
}
