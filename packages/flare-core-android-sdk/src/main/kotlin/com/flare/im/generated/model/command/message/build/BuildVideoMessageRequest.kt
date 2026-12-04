package com.flare.im.model.command.message.build

import com.flare.im.model.entity.MediaSource
import com.flare.im.model.content.VideoContentPayload

/** GENERATED. Do not edit by hand. */
/** Build a video message. */
data class BuildVideoMessageRequest(
    /** wire: `conversationId`. Target conversation id. */
    val conversationId: String = "",
    /** wire: `source`. Where the video comes from; a local source is uploaded by message.send. */
    val source: MediaSource,
    /** wire: `payload`. Optional video payload. */
    val payload: VideoContentPayload? = null,
)
