package com.flare.im.model.command.message.build

import com.flare.im.model.content.FileContentPayload
import com.flare.im.model.entity.MediaSource

/** GENERATED. Do not edit by hand. */
/** Build a file message. */
data class BuildFileMessageRequest(
    /** wire: `conversationId`. Target conversation id. */
    val conversationId: String = "",
    /** wire: `source`. Where the file comes from; a local source is uploaded by message.send. */
    val source: MediaSource,
    /** wire: `payload`. Optional file payload. */
    val payload: FileContentPayload? = null,
)
