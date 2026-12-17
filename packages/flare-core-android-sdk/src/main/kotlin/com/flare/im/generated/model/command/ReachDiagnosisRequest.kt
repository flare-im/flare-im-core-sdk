package com.flare.im.model.command

/** GENERATED. Do not edit by hand. */
/** Device facts only the platform can read, sent with `diagnostics.reach`. Every field is optional: a check whose fact is missing is left out. Unknown fields and values outside a field's set are refused. */
data class ReachDiagnosisRequest(
    /** wire: `autoStartSettings`. The device has a vendor auto-start settings page (Android). */
    val autoStartSettings: Boolean? = null,
    /** wire: `backgroundRestricted`. The system restricts the app in the background (Android). */
    val backgroundRestricted: Boolean? = null,
    /** wire: `batteryExempt`. The app is exempt from battery optimization (Android). */
    val batteryExempt: Boolean? = null,
    /** wire: `lastExit`. Why the system last ended the app's process (Android): `userRequested` (a force stop or a swipe from recents), `lowMemory` or `other`. */
    val lastExit: String? = null,
    /** wire: `lastExitAtMs`. When that happened, in Unix milliseconds. */
    val lastExitAtMs: Long? = null,
    /** wire: `notificationPermission`. Whether the user allows notifications: `granted`, `denied`, `notDetermined` or `unsupported`. Desktop and web rely on it; on a phone the engine's own permission decides and this only tells a user never asked from one who refused. */
    val notificationPermission: String? = null,
    /** wire: `standbyBucket`. The app standby bucket (Android): `active`, `workingSet`, `frequent`, `rare` or `restricted`. */
    val standbyBucket: String? = null,
)
