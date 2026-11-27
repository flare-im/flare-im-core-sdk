package com.flare.im.model.response

import com.flare.im.model.entity.SavedMediaFile

/** GENERATED. Do not edit by hand. */
/** media.save_message_media answer. */
data class SaveMessageMediaResponse(
    /** wire: `saved`. One entry per saved file, in message order. */
    val saved: List<SavedMediaFile> = emptyList(),
)
