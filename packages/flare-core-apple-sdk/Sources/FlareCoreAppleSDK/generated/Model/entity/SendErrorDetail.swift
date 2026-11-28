import Foundation

/// GENERATED. Do not edit by hand.
/// Structured rejection the server attached to a failed send ACK.
public struct SendErrorDetail: Codable, Sendable {
    /// wire: `code`. Server error code.
    public let code: Int32
    /// wire: `reason`. Machine-readable reason, e.g. a PreSend rejection code.
    public let reason: String
    /// wire: `message`. Human-readable message.
    public let message: String
    /// wire: `track`. Trace id for support; may be empty.
    public let track: String

    public init(code: Int32 = 0, reason: String = "", message: String = "", track: String = "") {
        self.code = code
        self.reason = reason
        self.message = message
        self.track = track
    }
}
