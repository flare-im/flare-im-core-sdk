package com.flare.im.model.content

import com.flare.im.model.entity.AppCardActionPayload

/** GENERATED. Do not edit by hand. */
/** Application card envelope. Payload bytes and action descriptors are supplied by the owner of the card type. */
data class AppCardContentPayload(
    /** wire: `appId`.  */
    val appId: String = "",
    /** wire: `cardType`.  */
    val cardType: String = "",
    /** wire: `title`.  */
    val title: String = "",
    /** wire: `subtitle`.  */
    val subtitle: String = "",
    /** wire: `summary`.  */
    val summary: String = "",
    /** wire: `thumbnailUrl`.  */
    val thumbnailUrl: String = "",
    /** wire: `payloadSchema`.  */
    val payloadSchema: String = "",
    /** wire: `payload`.  */
    val payload: List<Int> = emptyList(),
    /** wire: `actions`.  */
    val actions: List<AppCardActionPayload> = emptyList(),
    /** wire: `attributes`.  */
    val attributes: Map<String, String> = emptyMap(),
)
