package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** A normalized HTTP(S) destination and its activation decision. */
data class BodyLinkTarget(
    /** wire: `url`. Normalized HTTP or HTTPS destination. */
    val url: String = "",
    /** wire: `host`. Normalized destination host for presentation. */
    val host: String = "",
    /** wire: `activation`. Core's decision on direct activation or confirmation. */
    val activation: BodyLinkActivation,
)
