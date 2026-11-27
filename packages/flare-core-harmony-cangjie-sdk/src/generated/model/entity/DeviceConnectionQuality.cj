package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// A device link's measured quality.
public class DeviceConnectionQuality {
    // wire: `rttMs`. Round-trip time in milliseconds.
    public let rttMs: Int64
    // wire: `packetLossRate`. Packet loss rate, 0 to 1.
    public let packetLossRate: Float64
    // wire: `lastMeasuredAt`. When it was measured (ms).
    public let lastMeasuredAt: Int64
    // wire: `networkType`. Network type the device reported.
    public let networkType: String
    // wire: `signalStrength`. Signal strength the device reported.
    public let signalStrength: Int32

    public init(rttMs!: Int64, packetLossRate!: Float64, lastMeasuredAt!: Int64, networkType!: String, signalStrength!: Int32) {
        this.rttMs = rttMs
        this.packetLossRate = packetLossRate
        this.lastMeasuredAt = lastMeasuredAt
        this.networkType = networkType
        this.signalStrength = signalStrength
    }
}
