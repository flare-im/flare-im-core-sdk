package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/**  */
data class PluginProtectedFile(
    /** wire: `contentType`.  */
    val contentType: String = "",
    /** wire: `bytes`. Each byte is 0–255. Maximum 4 MiB. Keep only in memory. */
    val bytes: List<Int> = emptyList(),
)
