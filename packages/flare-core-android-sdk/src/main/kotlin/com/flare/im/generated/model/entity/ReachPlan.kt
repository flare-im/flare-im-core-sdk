package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** What the platform should do to keep the app reachable in the background. */
data class ReachPlan(
    /** wire: `backgroundLink`. Keep the resident background service running (start it again if the system refused or killed it). */
    val backgroundLink: Boolean = false,
    /** wire: `level`. Who alerts the user to a new message in the background. */
    val level: ReachLevel,
    /** wire: `periodicCatchUp`. Schedule the periodic background task that catches up. */
    val periodicCatchUp: Boolean = false,
)
