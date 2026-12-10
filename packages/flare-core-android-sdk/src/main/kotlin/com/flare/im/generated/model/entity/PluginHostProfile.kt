package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** The plugin UI a host can draw. */
data class PluginHostProfile(
    /** wire: `platform`. web, tauri, android, ios, flutter or harmonyos. */
    val platform: String = "",
    /** wire: `kitVocabulary`. The kit's PLUGIN_UI_VOCABULARY. */
    val kitVocabulary: Map<String, Any?> = emptyMap(),
    /** wire: `nativeAllowlist`. Native capabilities this host grants plugin actions. */
    val nativeAllowlist: List<String>? = null,
    /** wire: `sealedKinds`. Supported sealed panel kinds: pin and password. Defaults to empty. */
    val sealedKinds: List<String>? = null,
    /** wire: `protectedViewer`. The host can open protected materials in its native viewer. Defaults to false. */
    val protectedViewer: Boolean? = null,
    /** wire: `flowModalStack`. The host handles openFlow and closeFlow and preserves the modal stack. Defaults to false. */
    val flowModalStack: Boolean? = null,
    /** wire: `bundleRuntime`. {bridge, engine, engineMajor} when the host can open web bundles. */
    val bundleRuntime: Map<String, Any?>? = null,
)
