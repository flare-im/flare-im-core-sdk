import Foundation

/// GENERATED. Do not edit by hand.
/// Core refused the forward; nothing was sent.
public struct ForwardRefusal: Codable, Sendable {
    /// wire: `scope`. some or all of the picked messages.
    public let scope: ForwardRefusalScope
    /// wire: `messageIds`. The refused messages as Core names them (server id, else client id).
    public let messageIds: [String]

    public init(scope: ForwardRefusalScope, messageIds: [String] = []) {
        self.scope = scope
        self.messageIds = messageIds
    }
}
