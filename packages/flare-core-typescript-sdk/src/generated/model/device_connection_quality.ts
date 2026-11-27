/** GENERATED. Do not edit by hand. */

/** A device link's measured quality. */
export interface DeviceConnectionQuality {
  /** wire: `rttMs`. Round-trip time in milliseconds. */
  rttMs: number;
  /** wire: `packetLossRate`. Packet loss rate, 0 to 1. */
  packetLossRate: number;
  /** wire: `lastMeasuredAt`. When it was measured (ms). */
  lastMeasuredAt: number;
  /** wire: `networkType`. Network type the device reported. */
  networkType: string;
  /** wire: `signalStrength`. Signal strength the device reported. */
  signalStrength: number;
}
