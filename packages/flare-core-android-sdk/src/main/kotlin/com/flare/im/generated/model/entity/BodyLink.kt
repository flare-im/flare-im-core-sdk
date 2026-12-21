package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** An actionable, display-only annotation of a timeline message body. */
data class BodyLink(
    /** wire: `path`. JSON Pointer from the content payload (message.content on the wire, message.content.data in the SDK). At any docJson field, continue into the parsed RichDoc. The empty pointer identifies a root link card. */
    val path: String = "",
    /** wire: `range`. Omitted for the entire RichDoc link node or link card. */
    val range: BodyLinkRange? = null,
    /** wire: `rawUrl`. Complete source address on every span of a RichDoc link, before normalization. Use it for routing. */
    val rawUrl: String = "",
    /** wire: `target`. Destination and activation decision for the annotated text or node. */
    val target: BodyLinkTarget,
)
