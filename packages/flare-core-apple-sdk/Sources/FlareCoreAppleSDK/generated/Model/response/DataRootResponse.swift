import Foundation

/// GENERATED. Do not edit by hand.
/// Response fields for DataRootResponse.
public struct DataRootResponse: Codable, Sendable {
    /// wire: `dataRoot`. 
    public let dataRoot: String
    /// wire: `developmentMode`. 
    public let developmentMode: Bool?
    /// wire: `appId`. 
    public let appId: String?

    public init(dataRoot: String = "", developmentMode: Bool? = nil, appId: String? = nil) {
        self.dataRoot = dataRoot
        self.developmentMode = developmentMode
        self.appId = appId
    }
}
