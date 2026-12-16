package com.flare.im.model.media

/** GENERATED. Do not edit by hand. */
/** Image/video/audio/file source descriptor (uuid, url, dimensions). */
data class MediaSourceInfo(
    /** wire: `uuid`. Stable media uuid. */
    val uuid: String? = null,
    /** wire: `imageId`. Image id when applicable. */
    val imageId: String? = null,
    /** wire: `url`. Resolved URL. */
    val url: String? = null,
    /** wire: `mimeType`. MIME type. */
    val mimeType: String? = null,
    /** wire: `size`. Byte size. */
    val size: Long? = null,
    /** wire: `width`. Width in pixels. */
    val width: Int? = null,
    /** wire: `height`. Height in pixels. */
    val height: Int? = null,
    /** wire: `blurhash`. Blurhash placeholder for image previews. */
    val blurhash: String? = null,
    /** wire: `durationMs`. Duration for audio/video. */
    val durationMs: Int? = null,
    /** wire: `localPath`. This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input. */
    val localPath: String? = null,
    /** wire: `placeholderDataUrl`. The picture's blurhash decoded by the core into a tiny data:image/bmp;base64 picture (16 px on the long edge, shaped like width x height): draw it stretched and smoothed until the picture loads. Written by the core when it reads a message; absent without a blurhash. Never sent or accepted on input. */
    val placeholderDataUrl: String? = null,
)
