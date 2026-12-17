import Foundation

/// GENERATED. Do not edit by hand.
/// How well the app can alert the user to new messages in the background, judged from what the engine and the platform know.
public struct ReachDiagnosis: Codable, Sendable {
    /// wire: `catchUpAlerts`. How many alerts background catch-up showed since the process started.
    public let catchUpAlerts: UInt32
    /// wire: `checks`. The checks, worst first (`fail`, `warn`, `advice`, `ok`), then in a fixed order.
    public let checks: [ReachCheck]
    /// wire: `lastAlertAtMs`. When the engine last showed a system notification since the process started (Unix milliseconds).
    public let lastAlertAtMs: UInt64?
    /// wire: `lastRemotePushAtMs`. When the platform last handed the engine a remote push since the process started (Unix milliseconds).
    public let lastRemotePushAtMs: UInt64?
    /// wire: `level`. Who alerts the user to a new message in the background.
    public let level: ReachLevel
    /// wire: `report`. A redacted report for support, as compact JSON (`schema` `flare.reach-diagnosis/v1`, at most 4 KiB): only enums, flags, counts, millisecond times and push channel names. The host copies it as is.
    public let report: String
    /// wire: `status`. The worst status among the checks (`ok`, `advice`, `warn` or `fail`); `ok` when there is none.
    public let status: String

    public init(catchUpAlerts: UInt32 = 0, checks: [ReachCheck] = [], lastAlertAtMs: UInt64? = nil, lastRemotePushAtMs: UInt64? = nil, level: ReachLevel, report: String = "", status: String = "") {
        self.catchUpAlerts = catchUpAlerts
        self.checks = checks
        self.lastAlertAtMs = lastAlertAtMs
        self.lastRemotePushAtMs = lastRemotePushAtMs
        self.level = level
        self.report = report
        self.status = status
    }
}
