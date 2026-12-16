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
    /** wire: `sendOriginal`. Send the picture as it was picked (「原图」). Without it message.send uploads a JPEG thumbnail (long edge 800) and the picture compressed to a long edge of at most 2560, and fills width, height and blurhash. */
    val sendOriginal: Boolean? = null,
)
