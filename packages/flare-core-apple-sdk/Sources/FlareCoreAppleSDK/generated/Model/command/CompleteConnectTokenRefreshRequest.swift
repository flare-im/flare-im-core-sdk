import Foundation

/// GENERATED. Do not edit by hand.
/// Answer to one connect token refresh request.
public struct CompleteConnectTokenRefreshRequest: Codable, Sendable {
    /// wire: `requestId`. Request id the core asked with.
    public let requestId: UInt64
    /// wire: `token`. The new connect token; omitted or empty when none could be obtained.
    public let token: String?

    public init(requestId: UInt64 = 0, token: String? = nil) {
        self.requestId = requestId
        self.token = token
    }
}

extension CompleteConnectTokenRefreshRequest: CustomStringConvertible, CustomDebugStringConvertible, CustomReflectable {
    public var description: String { "CompleteConnectTokenRefreshRequest(requestId: \(String(describing: self.requestId)), token: \("<redacted>"))" }
    public var debugDescription: String { description }
    public var customMirror: Mirror { Mirror(self, children: ["requestId": String(describing: self.requestId), "token": "<redacted>"], displayStyle: .struct) }
}
