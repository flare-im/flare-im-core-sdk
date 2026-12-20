package com.flare.im.model.command

/** GENERATED. Do not edit by hand. */
/** Release the watch on the same SDK handle and account session. Returns true on removal, false for an unknown or already closed ID. */
data class CloseMediaCacheWatchRequest(
    /** wire: `subscriptionId`. Watch subscription identifier to release. */
    val subscriptionId: String = "",
)
