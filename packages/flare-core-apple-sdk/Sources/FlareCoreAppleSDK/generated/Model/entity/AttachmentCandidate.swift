import Foundation

/// GENERATED. Do not edit by hand.
/// One attachment in paste, drop or picker order.
public struct AttachmentCandidate: Codable, Sendable {
    /// wire: `name`. File name with no directory components.
    public let name: String
    /// wire: `mimeType`. Declared MIME; omitted, null and empty mean unknown.
    public let mimeType: String?
    /// wire: `sizeBytes`. Source size as a nonnegative safe JSON integer.
    public let sizeBytes: UInt64
    /// wire: `headerBase64`. Leading bytes only, as standard padded base64. Include enough of the prefix to reach the image dimensions, up to 1 MiB.
    public let headerBase64: String
    /// wire: `source`. The host entry point that supplied the candidate.
    public let source: AttachmentSource

    public init(name: String = "", mimeType: String? = nil, sizeBytes: UInt64 = 0, headerBase64: String = "", source: AttachmentSource) {
        self.name = name
        self.mimeType = mimeType
        self.sizeBytes = sizeBytes
        self.headerBase64 = headerBase64
        self.source = source
    }
}
