package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// One online device of a user.
public class DevicePresence {
    // wire: `deviceId`. Device id.
    public let deviceId: String
    // wire: `platform`. Device platform.
    public let platform: String
    // wire: `model`. Device model.
    public let model: String
    // wire: `osVersion`. OS version.
    public let osVersion: String
    // wire: `lastActiveTimeMs`. Last activity (ms).
    public let lastActiveTimeMs: Int64
    // wire: `priority`. Device priority.
    public let priority: Int32
    // wire: `tokenVersion`. Token version.
    public let tokenVersion: Int64
    // wire: `connectionQuality`. Optional. Link quality when measured.
    public let connectionQuality: ?DeviceConnectionQuality
    // wire: `conversationId`. Conversation the device is in, when it reported one.
    public let conversationId: String
    // wire: `gatewayId`. Gateway holding the link.
    public let gatewayId: String
    // wire: `serverId`. Server holding the link.
    public let serverId: String

    public init(deviceId!: String, platform!: String, model!: String, osVersion!: String, lastActiveTimeMs!: Int64, priority!: Int32, tokenVersion!: Int64, connectionQuality!: ?DeviceConnectionQuality, conversationId!: String, gatewayId!: String, serverId!: String) {
        this.deviceId = deviceId
        this.platform = platform
        this.model = model
        this.osVersion = osVersion
        this.lastActiveTimeMs = lastActiveTimeMs
        this.priority = priority
        this.tokenVersion = tokenVersion
        this.connectionQuality = connectionQuality
        this.conversationId = conversationId
        this.gatewayId = gatewayId
        this.serverId = serverId
    }
}
