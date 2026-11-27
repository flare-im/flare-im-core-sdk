import Foundation

/// GENERATED. Do not edit by hand.
/// A device link's measured quality.
public struct ConnectionQuality: Codable, Sendable {
    /// wire: `rttMs`. Round-trip time in milliseconds.
    public let rttMs: [String: String]
    /// wire: `packetLossRate`. Packet loss rate, 0 to 1.
    public let packetLossRate: Double
    /// wire: `lastMeasuredAt`. When it was measured (ms).
    public let lastMeasuredAt: [String: String]
    /// wire: `networkType`. Network type the device reported.
    public let networkType: String
    /// wire: `signalStrength`. Signal strength the device reported.
    public let signalStrength: [String: String]

    public init(rttMs: [String: String], packetLossRate: Double = 0.0, lastMeasuredAt: [String: String], networkType: String = "", signalStrength: [String: String]) {
        self.rttMs = rttMs
        self.packetLossRate = packetLossRate
        self.lastMeasuredAt = lastMeasuredAt
        self.networkType = networkType
        self.signalStrength = signalStrength
    }
}
