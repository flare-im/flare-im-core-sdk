import Foundation

/// GENERATED. Do not edit by hand.
/// Who alerts the user to a new message while the app is in the background. Platforms treat a value they do not know as `foreground`.
public enum ReachLevel: String, Codable, Sendable {
    case push = "push"
    case link = "link"
    case periodic = "periodic"
    case foreground = "foreground"
}
