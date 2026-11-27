package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** A device link's measured quality. */
data class DeviceConnectionQuality(
    /** wire: `rttMs`. Round-trip time in milliseconds. */
    val rttMs: Long = 0L,
    /** wire: `packetLossRate`. Packet loss rate, 0 to 1. */
    val packetLossRate: Double = 0.0,
    /** wire: `lastMeasuredAt`. When it was measured (ms). */
    val lastMeasuredAt: Long = 0L,
    /** wire: `networkType`. Network type the device reported. */
    val networkType: String = "",
    /** wire: `signalStrength`. Signal strength the device reported. */
    val signalStrength: Int = 0,
)
