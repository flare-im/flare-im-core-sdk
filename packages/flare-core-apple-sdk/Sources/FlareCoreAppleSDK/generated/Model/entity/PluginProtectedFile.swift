import Foundation

/// GENERATED. Do not edit by hand.
/// 
public struct PluginProtectedFile: Codable, Sendable {
    /// wire: `contentType`. 
    public let contentType: String
    /// wire: `bytes`. Each byte is 0–255. Maximum 4 MiB. Keep only in memory.
    public let bytes: [UInt32]

    public init(contentType: String = "", bytes: [UInt32] = []) {
        self.contentType = contentType
        self.bytes = bytes
    }
}
