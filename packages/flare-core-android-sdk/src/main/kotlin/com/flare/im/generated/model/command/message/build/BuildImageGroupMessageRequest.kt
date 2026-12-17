package com.flare.im.model.command.message.build

import com.flare.im.model.content.ImageGroupContentPayload

/** GENERATED. Do not edit by hand. */
/** Build an image group message. */
data class BuildImageGroupMessageRequest(
    /** wire: `conversationId`. Target conversation id. */
    val conversationId: String = "",
    /** wire: `payload`. Image group payload. */
    val payload: ImageGroupContentPayload,
    /** wire: `sendOriginal`. Keep the picked bytes for every local picture in this album. Defaults to false. On send, supported pictures get dimensions and a blurhash. Animations and undecodable files always keep their original bytes. */
    val sendOriginal: Boolean? = null,
)
