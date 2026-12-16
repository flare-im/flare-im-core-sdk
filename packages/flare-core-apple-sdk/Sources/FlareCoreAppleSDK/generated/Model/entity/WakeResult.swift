import Foundation

/// GENERATED. Do not edit by hand.
/// What a wake found, and when the platform should wake the engine again.
public struct WakeResult: Codable, Sendable {
    /// wire: `nextWakeInMs`. Milliseconds until the link's next heartbeat is due. Absent when the platform need not wake the engine: the app is in the foreground, the platform hands the link to the push channel in the background (iOS), or there is no usable session.
    public let nextWakeInMs: UInt64?
    /// wire: `online`. The link is connected and synced when the answer is given.
    public let online: Bool

    public init(nextWakeInMs: UInt64? = nil, online: Bool = false) {
        self.nextWakeInMs = nextWakeInMs
        self.online = online
    }
}
