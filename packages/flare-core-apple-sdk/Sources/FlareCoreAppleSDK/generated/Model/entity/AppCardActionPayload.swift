import Foundation

/// GENERATED. Do not edit by hand.
/// An application-defined card action descriptor.
public struct AppCardActionPayload: Codable, Sendable {
    /// wire: `id`. 
    public let id: String
    /// wire: `label`. 
    public let label: String
    /// wire: `actionType`. 
    public let actionType: String
    /// wire: `target`. 
    public let target: String
    /// wire: `attributes`. 
    public let attributes: [String: String]

    public init(id: String = "", label: String = "", actionType: String = "", target: String = "", attributes: [String: String] = [:]) {
        self.id = id
        self.label = label
        self.actionType = actionType
        self.target = target
        self.attributes = attributes
    }
}
