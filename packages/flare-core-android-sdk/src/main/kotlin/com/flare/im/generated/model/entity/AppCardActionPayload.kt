package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** An application-defined card action descriptor. */
data class AppCardActionPayload(
    /** wire: `id`.  */
    val id: String = "",
    /** wire: `label`.  */
    val label: String = "",
    /** wire: `actionType`.  */
    val actionType: String = "",
    /** wire: `target`.  */
    val target: String = "",
    /** wire: `attributes`.  */
    val attributes: Map<String, String> = emptyMap(),
)
