package flare_core_harmony_cangjie_sdk.model.content

import flare_core_harmony_cangjie_sdk.model.entity.MediaSource

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// One image inside an image group.
public class ImageGroupItem {
    // wire: `source`. Where the picture comes from; a local source is uploaded by message.send.
    public let source: MediaSource
    // wire: `url`. Optional. Resolved URL.
    public let url: ?String
    // wire: `title`. Optional. Item title.
    public let title: ?String
    // wire: `width`. Optional. Width.
    public let width: ?Int32
    // wire: `height`. Optional. Height.
    public let height: ?Int32

    public init(source!: MediaSource, url!: ?String, title!: ?String, width!: ?Int32, height!: ?Int32) {
        this.source = source
        this.url = url
        this.title = title
        this.width = width
        this.height = height
    }
}
