package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** A device link's measured quality. */
data class ConnectionQuality(
    /** wire: `rttMs`. Round-trip time in milliseconds. */
    val rttMs: Map<String, Any?>,
    /** wire: `packetLossRate`. Packet loss rate, 0 to 1. */
    val packetLossRate: Double = 0.0,
    /** wire: `lastMeasuredAt`. When it was measured (ms). */
    val lastMeasuredAt: Map<String, Any?>,
    /** wire: `networkType`. Network type the device reported. */
    val networkType: String = "",
    /** wire: `signalStrength`. Signal strength the device reported. */
    val signalStrength: Map<String, Any?>,
)
