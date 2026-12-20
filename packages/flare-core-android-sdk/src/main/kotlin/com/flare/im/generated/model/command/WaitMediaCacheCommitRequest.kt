package com.flare.im.model.command

/** GENERATED. Do not edit by hand. */
/** Wait for a strictly higher local commit revision. Re-reads the registered key only. A null snapshot means no newer revision arrived in 15 seconds; continue with the same afterRevision. Commits can coalesce. */
data class WaitMediaCacheCommitRequest(
    /** wire: `subscriptionId`. Watch subscription identifier returned by watchCache. */
    val subscriptionId: String = "",
    /** wire: `afterRevision`. Decimal u64 string of the last observed revision. */
    val afterRevision: String = "",
)
