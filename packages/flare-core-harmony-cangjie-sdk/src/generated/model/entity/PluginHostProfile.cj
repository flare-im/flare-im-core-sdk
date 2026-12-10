package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// The plugin UI a host can draw.
public class PluginHostProfile {
    // wire: `platform`. web, tauri, android, ios, flutter or harmonyos.
    public let platform: String
    // wire: `kitVocabulary`. The kit's PLUGIN_UI_VOCABULARY.
    public let kitVocabulary: String
    // wire: `nativeAllowlist`. Optional. Native capabilities this host grants plugin actions.
    public let nativeAllowlist: ?String
    // wire: `sealedKinds`. Optional. Supported sealed panel kinds: pin and password. Defaults to empty.
    public let sealedKinds: ?String
    // wire: `protectedViewer`. Optional. The host can open protected materials in its native viewer. Defaults to false.
    public let protectedViewer: ?Bool
    // wire: `flowModalStack`. Optional. The host handles openFlow and closeFlow and preserves the modal stack. Defaults to false.
    public let flowModalStack: ?Bool
    // wire: `bundleRuntime`. Optional. {bridge, engine, engineMajor} when the host can open web bundles.
    public let bundleRuntime: ?String

    public init(platform!: String, kitVocabulary!: String, nativeAllowlist!: ?String, sealedKinds!: ?String, protectedViewer!: ?Bool, flowModalStack!: ?Bool, bundleRuntime!: ?String) {
        this.platform = platform
        this.kitVocabulary = kitVocabulary
        this.nativeAllowlist = nativeAllowlist
        this.sealedKinds = sealedKinds
        this.protectedViewer = protectedViewer
        this.flowModalStack = flowModalStack
        this.bundleRuntime = bundleRuntime
    }
}
