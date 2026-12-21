package flare_core_harmony_cangjie_sdk.model.command

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// media.save_message_media request.
public class SaveMessageMediaRequest {
    // wire: `messageId`. The message (client or server id) whose media is saved.
    public let messageId: String
    // wire: `imageIndex`. Optional. The picture of an album to save, by position; omitted saves every picture.
    public let imageIndex: ?UInt32
    // wire: `targetDirectory`. Optional. For saveMessageMedia only: an existing absolute writable native directory, fixed for this call. Omit to use the user's download location and record the saved path.
    public let targetDirectory: ?String

    public init(messageId!: String, imageIndex!: ?UInt32, targetDirectory!: ?String = None) {
        this.messageId = messageId
        this.imageIndex = imageIndex
        this.targetDirectory = targetDirectory
    }
}
