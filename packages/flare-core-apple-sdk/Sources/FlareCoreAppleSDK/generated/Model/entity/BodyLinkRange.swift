import Foundation

/// GENERATED. Do not edit by hand.
/// UTF-16 code units within the referenced text field.
public struct BodyLinkRange: Codable, Sendable {
    /// wire: `start`. Zero-based offset from the start of the text field.
    public let start: UInt32
    /// wire: `length`. Number of UTF-16 code units in the link span.
    public let length: UInt32

    public init(start: UInt32 = 0, length: UInt32 = 0) {
        self.start = start
        self.length = length
    }
}
