package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** One online device of a user. */
data class DevicePresence(
    /** wire: `deviceId`. Device id. */
    val deviceId: String = "",
    /** wire: `platform`. Device platform. */
    val platform: String = "",
    /** wire: `model`. Device model. */
    val model: String = "",
    /** wire: `osVersion`. OS version. */
    val osVersion: String = "",
    /** wire: `lastActiveTimeMs`. Last activity (ms). */
    val lastActiveTimeMs: Map<String, Any?>,
    /** wire: `priority`. Device priority. */
    val priority: Map<String, Any?>,
    /** wire: `tokenVersion`. Token version. */
    val tokenVersion: Map<String, Any?>,
    /** wire: `connectionQuality`. Link quality when measured. */
    val connectionQuality: ConnectionQuality? = null,
    /** wire: `conversationId`. Conversation the device is in, when it reported one. */
    val conversationId: String = "",
    /** wire: `gatewayId`. Gateway holding the link. */
    val gatewayId: String = "",
    /** wire: `serverId`. Server holding the link. */
    val serverId: String = "",
)
