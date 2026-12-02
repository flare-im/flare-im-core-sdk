package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Response fields for UserDownloadDirectory. */
data class UserDownloadDirectory(
    /** wire: `managedByBrowser`.  */
    val managedByBrowser: Boolean? = null,
    /** wire: `supportsPicker`.  */
    val supportsPicker: Boolean? = null,
    /** wire: `directory`.  */
    val directory: String = "",
    /** wire: `defaultDirectory`.  */
    val defaultDirectory: String = "",
    /** wire: `customDirectory`.  */
    val customDirectory: String? = null,
    /** wire: `isCustom`.  */
    val isCustom: Boolean = false,
    /** wire: `subfolder`.  */
    val subfolder: String = "",
)
