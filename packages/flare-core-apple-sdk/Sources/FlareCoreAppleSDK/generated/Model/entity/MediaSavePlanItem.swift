import Foundation

/// GENERATED. Do not edit by hand.
/// One file a save to device takes: native hosts get it saved by media.save_message_media, the browser downloads url (or the address fileId resolves to) itself.
public struct MediaSavePlanItem: Codable, Sendable {
    /// wire: `fileId`. The stored file; when present the address is not used.
    public let fileId: String?
    /// wire: `url`. A checked http(s) address, for media with no stored file.
    public let url: String?
    /// wire: `fileName`. The name to save under: IMG_/VID_/AUD_ plus yyyyMMdd_HHmmss, or the sender's file name without folders.
    public let fileName: String
    /// wire: `downloadKey`. The key the save is recorded under: fileId, else url.
    public let downloadKey: String
    /// wire: `kind`. Picture, video, voice message or file.
    public let kind: MediaSaveKind

    public init(fileId: String? = nil, url: String? = nil, fileName: String = "", downloadKey: String = "", kind: MediaSaveKind) {
        self.fileId = fileId
        self.url = url
        self.fileName = fileName
        self.downloadKey = downloadKey
        self.kind = kind
    }
}
