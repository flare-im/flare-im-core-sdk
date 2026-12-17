package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** How well the app can alert the user to new messages in the background, judged from what the engine and the platform know. */
data class ReachDiagnosis(
    /** wire: `catchUpAlerts`. How many alerts background catch-up showed since the process started. */
    val catchUpAlerts: Int = 0,
    /** wire: `checks`. The checks, worst first (`fail`, `warn`, `advice`, `ok`), then in a fixed order. */
    val checks: List<ReachCheck> = emptyList(),
    /** wire: `lastAlertAtMs`. When the engine last showed a system notification since the process started (Unix milliseconds). */
    val lastAlertAtMs: Long? = null,
    /** wire: `lastRemotePushAtMs`. When the platform last handed the engine a remote push since the process started (Unix milliseconds). */
    val lastRemotePushAtMs: Long? = null,
    /** wire: `level`. Who alerts the user to a new message in the background. */
    val level: ReachLevel,
    /** wire: `report`. A redacted report for support, as compact JSON (`schema` `flare.reach-diagnosis/v1`, at most 4 KiB): only enums, flags, counts, millisecond times and push channel names. The host copies it as is. */
    val report: String = "",
    /** wire: `status`. The worst status among the checks (`ok`, `advice`, `warn` or `fail`); `ok` when there is none. */
    val status: String = "",
)
