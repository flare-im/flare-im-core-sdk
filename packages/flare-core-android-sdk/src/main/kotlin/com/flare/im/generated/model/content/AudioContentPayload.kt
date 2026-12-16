package com.flare.im.model.content

import com.flare.im.model.media.MediaSourceInfo

/** GENERATED. Do not edit by hand. */
/** Audio message payload. */
data class AudioContentPayload(
    /** wire: `audioId`. Uploaded audio id. */
    val audioId: String? = null,
    /** wire: `source`. Audio source. */
    val source: MediaSourceInfo? = null,
    /** wire: `durationMs`. Duration. */
    val durationMs: Int? = null,
    /** wire: `localPath`. This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input. */
    val localPath: String? = null,
)
