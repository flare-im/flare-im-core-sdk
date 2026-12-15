import Foundation

/// GENERATED. Do not edit by hand.
/// General is a private attachment. Avatar explicitly publishes a validated image. Image stores a validated private image outside attachment retention, accessible to the owner and explicitly authorized image resolvers.
public enum MediaUploadPurpose: String, Codable, Sendable {
    case general = "general"
    case avatar = "avatar"
    case image = "image"
}
