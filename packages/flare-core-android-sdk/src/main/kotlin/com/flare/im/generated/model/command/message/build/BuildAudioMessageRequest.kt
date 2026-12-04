package com.flare.im.model.command.message.build

import com.flare.im.model.content.AudioContentPayload
import com.flare.im.model.entity.MediaSource

/** GENERATED. Do not edit by hand. */
/** Build an audio message. */
data class BuildAudioMessageRequest(
    /** wire: `conversationId`. Target conversation id. */
    val conversationId: String = "",
    /** wire: `source`. Where the audio or voice clip comes from; a local source is uploaded by message.send. */
    val source: MediaSource,
    /** wire: `payload`. Optional audio payload. */
    val payload: AudioContentPayload? = null,
)
