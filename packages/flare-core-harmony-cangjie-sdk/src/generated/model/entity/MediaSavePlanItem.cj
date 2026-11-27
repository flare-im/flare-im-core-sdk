package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// One file a save to device takes: native hosts get it saved by media.save_message_media, the browser downloads url (or the address fileId resolves to) itself.
public class MediaSavePlanItem {
    // wire: `fileId`. Optional. The stored file; when present the address is not used.
    public let fileId: ?String
    // wire: `url`. Optional. A checked http(s) address, for media with no stored file.
    public let url: ?String
    // wire: `fileName`. The name to save under: IMG_/VID_/AUD_ plus yyyyMMdd_HHmmss, or the sender's file name without folders.
    public let fileName: String
    // wire: `downloadKey`. The key the save is recorded under: fileId, else url.
    public let downloadKey: String
    // wire: `kind`. Picture, video, voice message or file.
    public let kind: MediaSaveKind

    public init(fileId!: ?String, url!: ?String, fileName!: String, downloadKey!: String, kind!: MediaSaveKind) {
        this.fileId = fileId
        this.url = url
        this.fileName = fileName
        this.downloadKey = downloadKey
        this.kind = kind
    }
}
