package com.flare.im.model.command.message.build

import com.flare.im.model.content.ImageContentPayload
import com.flare.im.model.entity.MediaSource

/** GENERATED. Do not edit by hand. */
/** Build an image message. */
data class BuildImageMessageRequest(
    /** wire: `conversationId`. Target conversation id. */
    val conversationId: String = "",
    /** wire: `source`. Where the image comes from; a local source is uploaded by message.send. */
    val source: MediaSource,
    /** wire: `payload`. Optional rich image payload for UI preview. */
    val payload: ImageContentPayload? = null,
)
