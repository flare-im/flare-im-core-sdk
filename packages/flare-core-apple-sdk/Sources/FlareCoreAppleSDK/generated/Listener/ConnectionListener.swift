import Foundation

/// GENERATED. Do not edit by hand.
/// Connection listener callbacks.
public protocol ConnectionEventListener: AnyObject {
    /// The connection status changed (connection://status). Replace the held status whole and hand it to the Kit ConnectionNotice unchanged.
    func onConnectionStatusChanged(_ event: ConnectionStatus)
    /// The coarse sync state hint of the connection changed (connection.sync_state_changed).
    func onConnectionSyncStateChanged(_ event: ConnectionSyncStateEvent)
    /// The core estimated the server clock for the first time, or the estimate moved by a second or more (connection.server_clock). Use it instead of polling connection.get_server_clock.
    func onServerClockChanged(_ event: ServerClockResponse)
}

public extension ConnectionEventListener {
    func onConnectionStatusChanged(_ event: ConnectionStatus) {}
    func onConnectionSyncStateChanged(_ event: ConnectionSyncStateEvent) {}
    func onServerClockChanged(_ event: ServerClockResponse) {}
}
