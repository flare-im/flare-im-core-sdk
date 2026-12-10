import Foundation

/// GENERATED. Do not edit by hand.
/// The plugin UI a host can draw.
public struct PluginHostProfile: Sendable {
    /// wire: `platform`. web, tauri, android, ios, flutter or harmonyos.
    public let platform: String
    /// wire: `kitVocabulary`. The kit's PLUGIN_UI_VOCABULARY.
    public let kitVocabulary: [String: AnySendable]
    /// wire: `nativeAllowlist`. Native capabilities this host grants plugin actions.
    public let nativeAllowlist: [String]?
    /// wire: `sealedKinds`. Supported sealed panel kinds: pin and password. Defaults to empty.
    public let sealedKinds: [String]?
    /// wire: `protectedViewer`. The host can open protected materials in its native viewer. Defaults to false.
    public let protectedViewer: Bool?
    /// wire: `flowModalStack`. The host handles openFlow and closeFlow and preserves the modal stack. Defaults to false.
    public let flowModalStack: Bool?
    /// wire: `bundleRuntime`. {bridge, engine, engineMajor} when the host can open web bundles.
    public let bundleRuntime: [String: AnySendable]?

    public init(platform: String = "", kitVocabulary: [String: AnySendable] = [:], nativeAllowlist: [String]? = nil, sealedKinds: [String]? = nil, protectedViewer: Bool? = nil, flowModalStack: Bool? = nil, bundleRuntime: [String: AnySendable]? = nil) {
        self.platform = platform
        self.kitVocabulary = kitVocabulary
        self.nativeAllowlist = nativeAllowlist
        self.sealedKinds = sealedKinds
        self.protectedViewer = protectedViewer
        self.flowModalStack = flowModalStack
        self.bundleRuntime = bundleRuntime
    }
}
