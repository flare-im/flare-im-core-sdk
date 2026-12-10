// GENERATED. Do not edit by hand.

/// The plugin UI a host can draw.
final class PluginHostProfile {
  /// wire: `platform`. web, tauri, android, ios, flutter or harmonyos.
  final String platform;
  /// wire: `kitVocabulary`. The kit's PLUGIN_UI_VOCABULARY.
  final Map<String, Object?> kitVocabulary;
  /// wire: `nativeAllowlist`. Native capabilities this host grants plugin actions.
  final List<String>? nativeAllowlist;
  /// wire: `sealedKinds`. Supported sealed panel kinds: pin and password. Defaults to empty.
  final List<String>? sealedKinds;
  /// wire: `protectedViewer`. The host can open protected materials in its native viewer. Defaults to false.
  final bool? protectedViewer;
  /// wire: `flowModalStack`. The host handles openFlow and closeFlow and preserves the modal stack. Defaults to false.
  final bool? flowModalStack;
  /// wire: `bundleRuntime`. {bridge, engine, engineMajor} when the host can open web bundles.
  final Map<String, Object?>? bundleRuntime;

  const PluginHostProfile({
    this.platform = '',
    this.kitVocabulary = const {},
    this.nativeAllowlist,
    this.sealedKinds,
    this.protectedViewer,
    this.flowModalStack,
    this.bundleRuntime,
  });
}
