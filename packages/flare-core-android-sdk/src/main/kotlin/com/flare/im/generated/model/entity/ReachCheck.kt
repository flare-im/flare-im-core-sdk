package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** One row of the reach diagnosis. Hosts and kits skip a row whose `id` or `status` they do not know, and draw no button for an `action` they do not know. */
data class ReachCheck(
    /** wire: `action`. What the host can do about it: `requestNotificationPermission`, `openNotificationSettings`, `requestBatteryExemption`, `openBatterySettings`, `openAutoStartSettings`, `enableResidentLink` or `openConnectionDiagnostics`. */
    val action: String? = null,
    /** wire: `id`. What was checked: `notifications`, `push`, `residentLink`, `batteryOptimization`, `standbyBucket`, `lastExit`, `autoStart` or `link`. */
    val id: String = "",
    /** wire: `status`. `ok`, `advice`, `warn` or `fail`. */
    val status: String = "",
    /** wire: `value`. What was found. `push`: `ready`, `notEnabled`, `unavailable` or `pending`. `residentLink`: `running`, `pausedForPowerSaver`, `notNeeded`, `forbidden`, `off` or `notRunning`. `batteryOptimization`: `restricted`, `exempt` or `optimized`. `standbyBucket`: the bucket. `lastExit`: `userRequested` or `lowMemory`. `link`: the `connection://status` phase. Absent for `notifications` and `autoStart`. */
    val value: String? = null,
)
