package com.flare.im.model.command

/** GENERATED. Do not edit by hand. */
/** Request for prefetchGallery: a gallery opened on, or paged to, a picture message of an open timeline view. */
data class PrefetchGalleryRequest(
    /** wire: `viewId`. Timeline view id returned from openTimeline that the gallery was opened from. */
    val viewId: String = "",
    /** wire: `messageId`. Server or client id of the picture message the gallery shows; it must be a row of the view. */
    val messageId: String = "",
)
