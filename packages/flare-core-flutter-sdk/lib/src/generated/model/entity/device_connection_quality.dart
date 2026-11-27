// GENERATED. Do not edit by hand.

/// A device link's measured quality.
final class DeviceConnectionQuality {
  /// wire: `rttMs`. Round-trip time in milliseconds.
  final int rttMs;
  /// wire: `packetLossRate`. Packet loss rate, 0 to 1.
  final double packetLossRate;
  /// wire: `lastMeasuredAt`. When it was measured (ms).
  final int lastMeasuredAt;
  /// wire: `networkType`. Network type the device reported.
  final String networkType;
  /// wire: `signalStrength`. Signal strength the device reported.
  final int signalStrength;

  const DeviceConnectionQuality({
    this.rttMs = 0,
    this.packetLossRate = 0.0,
    this.lastMeasuredAt = 0,
    this.networkType = '',
    this.signalStrength = 0,
  });
}
