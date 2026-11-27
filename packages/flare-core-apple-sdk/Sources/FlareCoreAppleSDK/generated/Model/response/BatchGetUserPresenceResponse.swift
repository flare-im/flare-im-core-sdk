import Foundation

/// GENERATED. Do not edit by hand.
/// Presence of the requested users, one entry per distinct requested id, in request order.
public struct BatchGetUserPresenceResponse: Codable, Sendable {
    /// wire: `presences`. One entry per requested user.
    public let presences: [UserPresence]

    public init(presences: [UserPresence] = []) {
        self.presences = presences
    }
}
