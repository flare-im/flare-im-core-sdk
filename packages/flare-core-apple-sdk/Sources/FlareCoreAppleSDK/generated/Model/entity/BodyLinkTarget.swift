import Foundation

/// GENERATED. Do not edit by hand.
/// A normalized HTTP(S) destination and its activation decision.
public struct BodyLinkTarget: Codable, Sendable {
    /// wire: `url`. Normalized HTTP or HTTPS destination.
    public let url: String
    /// wire: `host`. Normalized destination host for presentation.
    public let host: String
    /// wire: `activation`. Core's decision on direct activation or confirmation.
    public let activation: BodyLinkActivation

    public init(url: String = "", host: String = "", activation: BodyLinkActivation) {
        self.url = url
        self.host = host
        self.activation = activation
    }
}
