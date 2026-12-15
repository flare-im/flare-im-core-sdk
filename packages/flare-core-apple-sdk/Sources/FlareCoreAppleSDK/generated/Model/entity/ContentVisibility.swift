import Foundation

/// GENERATED. Do not edit by hand.
/// Server projection of content availability.
public enum ContentVisibility: String, Codable, Sendable {
    case unspecified = "unspecified"
    case available = "available"
    case hidden = "hidden"
    case redacted = "redacted"
    case purged = "purged"
}
