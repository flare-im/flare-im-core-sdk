import Foundation

/// GENERATED. Do not edit by hand.
/// Response fields for UserDownloadDirectory.
public struct UserDownloadDirectory: Codable, Sendable {
    /// wire: `managedByBrowser`. 
    public let managedByBrowser: Bool?
    /// wire: `supportsPicker`. 
    public let supportsPicker: Bool?
    /// wire: `directory`. 
    public let directory: String
    /// wire: `defaultDirectory`. 
    public let defaultDirectory: String
    /// wire: `customDirectory`. 
    public let customDirectory: String?
    /// wire: `isCustom`. 
    public let isCustom: Bool
    /// wire: `subfolder`. 
    public let subfolder: String

    public init(managedByBrowser: Bool? = nil, supportsPicker: Bool? = nil, directory: String = "", defaultDirectory: String = "", customDirectory: String? = nil, isCustom: Bool = false, subfolder: String = "") {
        self.managedByBrowser = managedByBrowser
        self.supportsPicker = supportsPicker
        self.directory = directory
        self.defaultDirectory = defaultDirectory
        self.customDirectory = customDirectory
        self.isCustom = isCustom
        self.subfolder = subfolder
    }
}
