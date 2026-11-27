package com.flare.im.model.response

/** GENERATED. Do not edit by hand. */
/** media.saved_key answer. */
data class MediaSavedKeyResponse(
    /** wire: `downloadKey`. The key the message's saved copy is found by; absent for an album, a voice message or a message without media. */
    val downloadKey: String? = null,
)
