package com.flare.im.model.command

/** GENERATED. Do not edit by hand. */
/** What business code adds to the app icon badge under an opaque key. */
data class SetBadgeContributionRequest(
    /** wire: `count`. Items the key adds to the badge; 0 removes the key. */
    val count: Int = 0,
    /** wire: `key`. The caller's own key, 1 to 128 bytes; setting it again replaces its count. */
    val key: String = "",
)
