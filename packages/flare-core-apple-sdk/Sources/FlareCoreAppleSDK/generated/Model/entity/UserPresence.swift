import Foundation

/// GENERATED. Do not edit by hand.
/// A user's presence as the core reads it.
public struct UserPresence: Codable, Sendable {
    /// wire: `userId`. User id.
    public let userId: String
    /// wire: `isOnline`. Whether any device is online.
    public let isOnline: Bool
    /// wire: `status`. Status the user set (online, busy, away, offline, invisible).
    public let status: String
    /// wire: `lastSeenMs`. Last time seen (ms); 0 when never seen.
    public let lastSeenMs: [String: String]
    /// wire: `devices`. Online devices.
    public let devices: [DevicePresence]
    /// wire: `display`. Presence to show, projected by the core: busy or away while online with that status, otherwise online; offline when seen before; absent for a user never seen.
    public let display: PresenceDisplay?

    public init(userId: String = "", isOnline: Bool = false, status: String = "", lastSeenMs: [String: String], devices: [DevicePresence] = [], display: PresenceDisplay? = nil) {
        self.userId = userId
        self.isOnline = isOnline
        self.status = status
        self.lastSeenMs = lastSeenMs
        self.devices = devices
        self.display = display
    }
}
