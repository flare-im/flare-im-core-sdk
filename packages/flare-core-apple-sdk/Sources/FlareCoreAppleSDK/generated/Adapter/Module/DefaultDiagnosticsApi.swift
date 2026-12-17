import Foundation

/// GENERATED. Do not edit by hand.
public final class DefaultDiagnosticsApi: DiagnosticsApiProtocol {
    private let bridge: any NativeBridgeProtocol

    public init(bridge: any NativeBridgeProtocol) {
        self.bridge = bridge
    }

    public func getSdkVersion() async throws -> SdkVersion {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.diagnosticsSdkVersion, request: nil)
        return try sdkVersionFromJson(raw)
    }

    public func getFfiContractVersion() async throws -> FfiContractVersion {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.diagnosticsFfiContractVersion, request: nil)
        return try ffiContractVersionFromJson(raw)
    }

    public func getDataRoot() async throws -> DataRootResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.diagnosticsDataRoot, request: nil)
        return try dataRootResponseFromJson(raw)
    }

    public func getRuntimeHealth() async throws -> RuntimeHealthResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.diagnosticsRuntimeHealth, request: nil)
        return try runtimeHealthResponseFromJson(raw)
    }

    public func diagnoseReach(_ request: ReachDiagnosisRequest) async throws -> ReachDiagnosis {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.diagnosticsReach, request: reachDiagnosisRequestToMap(request))
        return try reachDiagnosisFromJson(raw)
    }
}
