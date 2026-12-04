package com.flare.im.model.content

import com.flare.im.model.entity.MediaSource

/** GENERATED. Do not edit by hand. */
/** One image inside an image group. */
data class ImageGroupItem(
    /** wire: `source`. Where the picture comes from; a local source is uploaded by message.send. */
    val source: MediaSource,
    /** wire: `url`. Resolved URL. */
    val url: String? = null,
    /** wire: `title`. Item title. */
    val title: String? = null,
    /** wire: `width`. Width. */
    val width: Int? = null,
    /** wire: `height`. Height. */
    val height: Int? = null,
)
