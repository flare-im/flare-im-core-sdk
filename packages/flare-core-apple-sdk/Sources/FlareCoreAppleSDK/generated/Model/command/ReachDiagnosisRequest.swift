import Foundation

/// GENERATED. Do not edit by hand.
/// Device facts only the platform can read, sent with `diagnostics.reach`. Every field is optional: a check whose fact is missing is left out. Unknown fields and values outside a field's set are refused.
public struct ReachDiagnosisRequest: Codable, Sendable {
    /// wire: `autoStartSettings`. The device has a vendor auto-start settings page (Android).
    public let autoStartSettings: Bool?
    /// wire: `backgroundRestricted`. The system restricts the app in the background (Android).
    public let backgroundRestricted: Bool?
    /// wire: `batteryExempt`. The app is exempt from battery optimization (Android).
    public let batteryExempt: Bool?
    /// wire: `lastExit`. Why the system last ended the app's process (Android): `userRequested` (a force stop or a swipe from recents), `lowMemory` or `other`.
    public let lastExit: String?
    /// wire: `lastExitAtMs`. When that happened, in Unix milliseconds.
    public let lastExitAtMs: UInt64?
    /// wire: `notificationPermission`. Whether the user allows notifications: `granted`, `denied`, `notDetermined` or `unsupported`. Desktop and web rely on it; on a phone the engine's own permission decides and this only tells a user never asked from one who refused.
    public let notificationPermission: String?
    /// wire: `standbyBucket`. The app standby bucket (Android): `active`, `workingSet`, `frequent`, `rare` or `restricted`.
    public let standbyBucket: String?

    public init(autoStartSettings: Bool? = nil, backgroundRestricted: Bool? = nil, batteryExempt: Bool? = nil, lastExit: String? = nil, lastExitAtMs: UInt64? = nil, notificationPermission: String? = nil, standbyBucket: String? = nil) {
        self.autoStartSettings = autoStartSettings
        self.backgroundRestricted = backgroundRestricted
        self.batteryExempt = batteryExempt
        self.lastExit = lastExit
        self.lastExitAtMs = lastExitAtMs
        self.notificationPermission = notificationPermission
        self.standbyBucket = standbyBucket
    }
}
