import Foundation

/// GENERATED. Do not edit by hand.
/// A device link's measured quality.
public struct DeviceConnectionQuality: Codable, Sendable {
    /// wire: `rttMs`. Round-trip time in milliseconds.
    public let rttMs: Int64
    /// wire: `packetLossRate`. Packet loss rate, 0 to 1.
    public let packetLossRate: Double
    /// wire: `lastMeasuredAt`. When it was measured (ms).
    public let lastMeasuredAt: Int64
    /// wire: `networkType`. Network type the device reported.
    public let networkType: String
    /// wire: `signalStrength`. Signal strength the device reported.
    public let signalStrength: Int32

    public init(rttMs: Int64 = 0, packetLossRate: Double = 0.0, lastMeasuredAt: Int64 = 0, networkType: String = "", signalStrength: Int32 = 0) {
        self.rttMs = rttMs
        self.packetLossRate = packetLossRate
        self.lastMeasuredAt = lastMeasuredAt
        self.networkType = networkType
        self.signalStrength = signalStrength
    }
}
