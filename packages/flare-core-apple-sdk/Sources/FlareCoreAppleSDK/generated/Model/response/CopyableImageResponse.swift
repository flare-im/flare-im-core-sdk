import Foundation

/// GENERATED. Do not edit by hand.
/// One prepared PNG.
public struct CopyableImageResponse: Codable, Sendable {
    /// wire: `pngBase64`. Standard padded base64 encoding of a PNG. For animated GIF the PNG is its first frame.
    public let pngBase64: String
    /// wire: `width`. PNG width in pixels.
    public let width: UInt32
    /// wire: `height`. PNG height in pixels.
    public let height: UInt32

    public init(pngBase64: String = "", width: UInt32 = 0, height: UInt32 = 0) {
        self.pngBase64 = pngBase64
        self.width = width
        self.height = height
    }
}
