import Foundation

/// GENERATED. Do not edit by hand.
/// One image inside an image group.
public struct ImageGroupItem: Codable, Sendable {
    /// wire: `source`. Where the picture comes from; a local source is uploaded by message.send.
    public let source: MediaSource
    /// wire: `url`. Resolved URL.
    public let url: String?
    /// wire: `title`. Item title.
    public let title: String?
    /// wire: `width`. Width.
    public let width: Int32?
    /// wire: `height`. Height.
    public let height: Int32?

    public init(source: MediaSource, url: String? = nil, title: String? = nil, width: Int32? = nil, height: Int32? = nil) {
        self.source = source
        self.url = url
        self.title = title
        self.width = width
        self.height = height
    }
}
