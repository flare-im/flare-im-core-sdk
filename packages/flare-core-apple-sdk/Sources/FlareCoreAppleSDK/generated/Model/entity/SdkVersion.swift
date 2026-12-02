import Foundation

/// GENERATED. Do not edit by hand.
/// Response fields for SdkVersion.
public struct SdkVersion: Codable, Sendable {
    /// wire: `version`. 
    public let version: String
    /// wire: `runtime`. 
    public let runtime: String?

    public init(version: String = "", runtime: String? = nil) {
        self.version = version
        self.runtime = runtime
    }
}
