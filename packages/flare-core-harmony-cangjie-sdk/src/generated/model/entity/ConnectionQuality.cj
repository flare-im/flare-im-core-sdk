package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// A device link's measured quality.
public class ConnectionQuality {
    // wire: `rttMs`. Round-trip time in milliseconds.
    public let rttMs: String
    // wire: `packetLossRate`. Packet loss rate, 0 to 1.
    public let packetLossRate: Float64
    // wire: `lastMeasuredAt`. When it was measured (ms).
    public let lastMeasuredAt: String
    // wire: `networkType`. Network type the device reported.
    public let networkType: String
    // wire: `signalStrength`. Signal strength the device reported.
    public let signalStrength: String

    public init(rttMs!: String, packetLossRate!: Float64, lastMeasuredAt!: String, networkType!: String, signalStrength!: String) {
        this.rttMs = rttMs
        this.packetLossRate = packetLossRate
        this.lastMeasuredAt = lastMeasuredAt
        this.networkType = networkType
        this.signalStrength = signalStrength
    }
}
