package com.flare.im.model.command

/** GENERATED. Do not edit by hand. */
/** media.save_message_media request. */
data class SaveMessageMediaRequest(
    /** wire: `messageId`. The message (client or server id) whose media is saved. */
    val messageId: String = "",
    /** wire: `imageIndex`. The picture of an album to save, by position; omitted saves every picture. */
    val imageIndex: Int? = null,
)
