import Foundation

/// GENERATED. Do not edit by hand.
/// Response fields for DataRootResponse.
public struct DataRootResponse: Codable, Sendable {
    /// wire: `dataRoot`. 
    public let dataRoot: String
    /// wire: `developmentMode`. 
    public let developmentMode: Bool?
    /// wire: `tenantId`. 
    public let tenantId: String?

    public init(dataRoot: String = "", developmentMode: Bool? = nil, tenantId: String? = nil) {
        self.dataRoot = dataRoot
        self.developmentMode = developmentMode
        self.tenantId = tenantId
    }
}
