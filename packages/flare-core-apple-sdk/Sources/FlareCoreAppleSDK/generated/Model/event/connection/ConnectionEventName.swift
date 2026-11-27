import Foundation

/// GENERATED. Do not edit by hand.
/// Connection event name: the one status event, the coarse sync state hint, and the server clock estimate (a ServerClockResponse, sent when first estimated or changed by a second or more).
public enum ConnectionEventName: String, Codable, Sendable {
    case status = "status"
    case syncStateChanged = "sync_state_changed"
    case serverClock = "server_clock"
}
