package flare_core_harmony_cangjie_sdk.model.response

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Response fields for DataRootResponse.
public class DataRootResponse {
    // wire: `dataRoot`. 
    public let dataRoot: String
    // wire: `developmentMode`. Optional. 
    public let developmentMode: ?Bool
    // wire: `tenantId`. Optional. 
    public let tenantId: ?String

    public init(dataRoot!: String, developmentMode!: ?Bool, tenantId!: ?String) {
        this.dataRoot = dataRoot
        this.developmentMode = developmentMode
        this.tenantId = tenantId
    }
}
