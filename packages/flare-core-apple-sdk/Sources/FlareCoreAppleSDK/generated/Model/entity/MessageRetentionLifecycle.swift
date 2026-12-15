import Foundation

/// GENERATED. Do not edit by hand.
/// Server retention lifecycle.
public enum MessageRetentionLifecycle: String, Codable, Sendable {
    case unspecified = "unspecified"
    case none = "none"
    case active = "active"
    case scheduled = "scheduled"
    case expired = "expired"
    case purged = "purged"
}
