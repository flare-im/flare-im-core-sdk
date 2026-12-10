// GENERATED. Do not edit by hand.

/** The plugin UI a host can draw. */
export interface PluginHostProfile {
  /** wire: `platform`. web, tauri, android, ios, flutter or harmonyos. */
  platform: string;
  /** wire: `kitVocabulary`. The kit's PLUGIN_UI_VOCABULARY. */
  kitVocabulary: Record<string, Object>;
  /** wire: `nativeAllowlist`. Native capabilities this host grants plugin actions. */
  nativeAllowlist?: Array<string>;
  /** wire: `sealedKinds`. Supported sealed panel kinds: pin and password. Defaults to empty. */
  sealedKinds?: Array<string>;
  /** wire: `protectedViewer`. The host can open protected materials in its native viewer. Defaults to false. */
  protectedViewer?: boolean;
  /** wire: `flowModalStack`. The host handles openFlow and closeFlow and preserves the modal stack. Defaults to false. */
  flowModalStack?: boolean;
  /** wire: `bundleRuntime`. {bridge, engine, engineMajor} when the host can open web bundles. */
  bundleRuntime?: Record<string, Object>;
}
