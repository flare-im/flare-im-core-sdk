package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Where one saved file landed. */
data class SavedMediaFile(
    /** wire: `path`. The saved file (absolute path). */
    val path: String = "",
    /** wire: `directory`. The folder it is in. */
    val directory: String = "",
    /** wire: `fileName`. The name it was saved under (a number is added when the name was taken). */
    val fileName: String = "",
    /** wire: `sizeBytes`. Size of the saved file. */
    val sizeBytes: Long = 0L,
    /** wire: `fromCache`. Copied from the local media cache instead of downloaded. */
    val fromCache: Boolean = false,
    /** wire: `downloadKey`. The transfer key. Saves to the user's download location also record the saved path under this key. */
    val downloadKey: String = "",
)
