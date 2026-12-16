package com.flare.im.model.content

import com.flare.im.model.media.MediaSourceInfo

/** GENERATED. Do not edit by hand. */
/** Video message payload. */
data class VideoContentPayload(
    /** wire: `videoId`. Uploaded video id. */
    val videoId: String? = null,
    /** wire: `source`. Video source. */
    val source: MediaSourceInfo? = null,
    /** wire: `cover`. Cover image. */
    val cover: MediaSourceInfo? = null,
    /** wire: `description`. Caption. */
    val description: String? = null,
    /** wire: `localPath`. This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input. */
    val localPath: String? = null,
)
