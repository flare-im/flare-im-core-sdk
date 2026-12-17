import Foundation

/// GENERATED. Do not edit by hand.
/// One row of the reach diagnosis. Hosts and kits skip a row whose `id` or `status` they do not know, and draw no button for an `action` they do not know.
public struct ReachCheck: Codable, Sendable {
    /// wire: `action`. What the host can do about it: `requestNotificationPermission`, `openNotificationSettings`, `requestBatteryExemption`, `openBatterySettings`, `openAutoStartSettings`, `enableResidentLink` or `openConnectionDiagnostics`.
    public let action: String?
    /// wire: `id`. What was checked: `notifications`, `push`, `residentLink`, `batteryOptimization`, `standbyBucket`, `lastExit`, `autoStart` or `link`.
    public let id: String
    /// wire: `status`. `ok`, `advice`, `warn` or `fail`.
    public let status: String
    /// wire: `value`. What was found. `push`: `ready`, `notEnabled`, `unavailable` or `pending`. `residentLink`: `running`, `pausedForPowerSaver`, `notNeeded`, `forbidden`, `off` or `notRunning`. `batteryOptimization`: `restricted`, `exempt` or `optimized`. `standbyBucket`: the bucket. `lastExit`: `userRequested` or `lowMemory`. `link`: the `connection://status` phase. Absent for `notifications` and `autoStart`.
    public let value: String?

    public init(action: String? = nil, id: String = "", status: String = "", value: String? = nil) {
        self.action = action
        self.id = id
        self.status = status
        self.value = value
    }
}
