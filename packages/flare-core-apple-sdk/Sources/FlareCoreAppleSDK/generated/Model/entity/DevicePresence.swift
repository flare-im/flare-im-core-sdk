import Foundation

/// GENERATED. Do not edit by hand.
/// One online device of a user.
public struct DevicePresence: Codable, Sendable {
    /// wire: `deviceId`. Device id.
    public let deviceId: String
    /// wire: `platform`. Device platform.
    public let platform: String
    /// wire: `model`. Device model.
    public let model: String
    /// wire: `osVersion`. OS version.
    public let osVersion: String
    /// wire: `lastActiveTimeMs`. Last activity (ms).
    public let lastActiveTimeMs: Int64
    /// wire: `priority`. Device priority.
    public let priority: Int32
    /// wire: `tokenVersion`. Token version.
    public let tokenVersion: Int64
    /// wire: `connectionQuality`. Link quality when measured.
    public let connectionQuality: DeviceConnectionQuality?
    /// wire: `conversationId`. Conversation the device is in, when it reported one.
    public let conversationId: String
    /// wire: `gatewayId`. Gateway holding the link.
    public let gatewayId: String
    /// wire: `serverId`. Server holding the link.
    public let serverId: String

    public init(deviceId: String = "", platform: String = "", model: String = "", osVersion: String = "", lastActiveTimeMs: Int64 = 0, priority: Int32 = 0, tokenVersion: Int64 = 0, connectionQuality: DeviceConnectionQuality? = nil, conversationId: String = "", gatewayId: String = "", serverId: String = "") {
        self.deviceId = deviceId
        self.platform = platform
        self.model = model
        self.osVersion = osVersion
        self.lastActiveTimeMs = lastActiveTimeMs
        self.priority = priority
        self.tokenVersion = tokenVersion
        self.connectionQuality = connectionQuality
        self.conversationId = conversationId
        self.gatewayId = gatewayId
        self.serverId = serverId
    }
}
