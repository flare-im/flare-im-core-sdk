import Foundation

/// GENERATED. Do not edit by hand.
/// SDK version and FFI contract diagnostics.
public protocol DiagnosticsApiProtocol: AnyObject {
    func getSdkVersion() async throws -> SdkVersion
    func getFfiContractVersion() async throws -> FfiContractVersion
    func getDataRoot() async throws -> DataRootResponse
    func getRuntimeHealth() async throws -> RuntimeHealthResponse
}
