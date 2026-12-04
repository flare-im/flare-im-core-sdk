import Foundation

/// GENERATED. Do not edit by hand.
/// How a media source names its file: an id already on the media service (uploaded, never uploaded again) or a local source that message.send uploads first (path, uri, blob).
public enum MediaSourceKind: String, Codable, Sendable {
    case uploaded = "uploaded"
    case path = "path"
    case uri = "uri"
    case blob = "blob"
}
