import Foundation

/// GENERATED. Do not edit by hand.
/// What a failed send means for the sender, classified by the core from the error code.
public enum MessageSendFailureKind: String, Codable, Sendable {
    case notConnected = "notConnected"
    case rejected = "rejected"
    case unknown = "unknown"
}
