package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Response fields for UserDownloadDirectory.
public class UserDownloadDirectory {
    // wire: `managedByBrowser`. Optional. 
    public let managedByBrowser: ?Bool
    // wire: `supportsPicker`. Optional. 
    public let supportsPicker: ?Bool
    // wire: `directory`. 
    public let directory: String
    // wire: `defaultDirectory`. 
    public let defaultDirectory: String
    // wire: `customDirectory`. Optional. 
    public let customDirectory: ?String
    // wire: `isCustom`. 
    public let isCustom: Bool
    // wire: `subfolder`. 
    public let subfolder: String

    public init(managedByBrowser!: ?Bool, supportsPicker!: ?Bool, directory!: String, defaultDirectory!: String, customDirectory!: ?String, isCustom!: Bool, subfolder!: String) {
        this.managedByBrowser = managedByBrowser
        this.supportsPicker = supportsPicker
        this.directory = directory
        this.defaultDirectory = defaultDirectory
        this.customDirectory = customDirectory
        this.isCustom = isCustom
        this.subfolder = subfolder
    }
}
