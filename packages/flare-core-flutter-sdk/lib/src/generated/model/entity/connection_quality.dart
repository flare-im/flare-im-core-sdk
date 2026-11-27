// GENERATED. Do not edit by hand.

/// A device link's measured quality.
final class ConnectionQuality {
  /// wire: `rttMs`. Round-trip time in milliseconds.
  final Map<String, Object?> rttMs;
  /// wire: `packetLossRate`. Packet loss rate, 0 to 1.
  final double packetLossRate;
  /// wire: `lastMeasuredAt`. When it was measured (ms).
  final Map<String, Object?> lastMeasuredAt;
  /// wire: `networkType`. Network type the device reported.
  final String networkType;
  /// wire: `signalStrength`. Signal strength the device reported.
  final Map<String, Object?> signalStrength;

  const ConnectionQuality({
    required this.rttMs,
    this.packetLossRate = 0.0,
    required this.lastMeasuredAt,
    this.networkType = '',
    required this.signalStrength,
  });
}
