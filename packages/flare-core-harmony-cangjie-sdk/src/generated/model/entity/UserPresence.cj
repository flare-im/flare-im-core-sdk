package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// A user's presence as the core reads it.
public class UserPresence {
    // wire: `userId`. User id.
    public let userId: String
    // wire: `isOnline`. Whether any device is online.
    public let isOnline: Bool
    // wire: `status`. Status the user set (online, busy, away, offline, invisible).
    public let status: String
    // wire: `lastSeenMs`. Last time seen (ms); 0 when never seen.
    public let lastSeenMs: Int64
    // wire: `devices`. Online devices.
    public let devices: String
    // wire: `display`. Optional. Presence to show, projected by the core: busy or away while online with that status, otherwise online; offline when seen before; absent for a user never seen.
    public let display: ?PresenceDisplay
    // wire: `freshness`. Freshness of the locally observed or fetched presence.
    public let freshness: PresenceFreshness

    public init(userId!: String, isOnline!: Bool, status!: String, lastSeenMs!: Int64, devices!: String, display!: ?PresenceDisplay, freshness!: PresenceFreshness) {
        this.userId = userId
        this.isOnline = isOnline
        this.status = status
        this.lastSeenMs = lastSeenMs
        this.devices = devices
        this.display = display
        this.freshness = freshness
    }
}
