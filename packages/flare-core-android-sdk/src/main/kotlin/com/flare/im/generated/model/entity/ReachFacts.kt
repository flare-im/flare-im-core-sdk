package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** Facts the platform reports about keeping the app reachable in the background. A field left out keeps its last reported value; each starts as `false`. */
data class ReachFacts(
    /** wire: `powerSaver`. The system power saver is on. */
    val powerSaver: Boolean? = null,
    /** wire: `residentRunning`. The resident background service is running now. */
    val residentRunning: Boolean? = null,
    /** wire: `residentSwitch`. The user's switch for the resident background service is on. */
    val residentSwitch: Boolean? = null,
)
