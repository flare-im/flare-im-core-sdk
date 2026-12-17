package flare_core_harmony_cangjie_sdk.model.command

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Device facts only the platform can read, sent with `diagnostics.reach`. Every field is optional: a check whose fact is missing is left out. Unknown fields and values outside a field's set are refused.
public class ReachDiagnosisRequest {
    // wire: `autoStartSettings`. Optional. The device has a vendor auto-start settings page (Android).
    public let autoStartSettings: ?Bool
    // wire: `backgroundRestricted`. Optional. The system restricts the app in the background (Android).
    public let backgroundRestricted: ?Bool
    // wire: `batteryExempt`. Optional. The app is exempt from battery optimization (Android).
    public let batteryExempt: ?Bool
    // wire: `lastExit`. Optional. Why the system last ended the app's process (Android): `userRequested` (a force stop or a swipe from recents), `lowMemory` or `other`.
    public let lastExit: ?String
    // wire: `lastExitAtMs`. Optional. When that happened, in Unix milliseconds.
    public let lastExitAtMs: ?UInt64
    // wire: `notificationPermission`. Optional. Whether the user allows notifications: `granted`, `denied`, `notDetermined` or `unsupported`. Desktop and web rely on it; on a phone the engine's own permission decides and this only tells a user never asked from one who refused.
    public let notificationPermission: ?String
    // wire: `standbyBucket`. Optional. The app standby bucket (Android): `active`, `workingSet`, `frequent`, `rare` or `restricted`.
    public let standbyBucket: ?String

    public init(autoStartSettings!: ?Bool, backgroundRestricted!: ?Bool, batteryExempt!: ?Bool, lastExit!: ?String, lastExitAtMs!: ?UInt64, notificationPermission!: ?String, standbyBucket!: ?String) {
        this.autoStartSettings = autoStartSettings
        this.backgroundRestricted = backgroundRestricted
        this.batteryExempt = batteryExempt
        this.lastExit = lastExit
        this.lastExitAtMs = lastExitAtMs
        this.notificationPermission = notificationPermission
        this.standbyBucket = standbyBucket
    }
}
