import Foundation

/// GENERATED. Do not edit by hand.
/// Decision required before a message body link can be opened.
public enum BodyLinkActivation: String, Codable, Sendable {
    case direct = "direct"
    case confirmHidden = "confirmHidden"
    case confirmSuspicious = "confirmSuspicious"
}
