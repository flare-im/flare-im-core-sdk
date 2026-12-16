import Foundation

/// GENERATED. Do not edit by hand.
/// Image/video/audio/file source descriptor (uuid, url, dimensions).
public struct MediaSourceInfo: Codable, Sendable {
    /// wire: `uuid`. Stable media uuid.
    public let uuid: String?
    /// wire: `imageId`. Image id when applicable.
    public let imageId: String?
    /// wire: `url`. Resolved URL.
    public let url: String?
    /// wire: `mimeType`. MIME type.
    public let mimeType: String?
    /// wire: `size`. Byte size.
    public let size: UInt64?
    /// wire: `width`. Width in pixels.
    public let width: Int32?
    /// wire: `height`. Height in pixels.
    public let height: Int32?
    /// wire: `blurhash`. Blurhash placeholder for image previews.
    public let blurhash: String?
    /// wire: `durationMs`. Duration for audio/video.
    public let durationMs: Int32?
    /// wire: `localPath`. This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input.
    public let localPath: String?
    /// wire: `placeholderDataUrl`. The picture's blurhash decoded by the core into a tiny data:image/bmp;base64 picture (16 px on the long edge, shaped like width x height): draw it stretched and smoothed until the picture loads. Written by the core when it reads a message; absent without a blurhash. Never sent or accepted on input.
    public let placeholderDataUrl: String?

    public init(uuid: String? = nil, imageId: String? = nil, url: String? = nil, mimeType: String? = nil, size: UInt64? = nil, width: Int32? = nil, height: Int32? = nil, blurhash: String? = nil, durationMs: Int32? = nil, localPath: String? = nil, placeholderDataUrl: String? = nil) {
        self.uuid = uuid
        self.imageId = imageId
        self.url = url
        self.mimeType = mimeType
        self.size = size
        self.width = width
        self.height = height
        self.blurhash = blurhash
        self.durationMs = durationMs
        self.localPath = localPath
        self.placeholderDataUrl = placeholderDataUrl
    }
}
