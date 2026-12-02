import Foundation

/// GENERATED. Do not edit by hand.
/// References a user by their opaque ID.
public struct UserRef: Codable, Sendable {
    /// wire: `userId`. 
    public let userId: String

    public init(userId: String = "") {
        self.userId = userId
    }
}
