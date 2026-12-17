package flare_core_harmony_cangjie_sdk.adapter

import flare_core_harmony_cangjie_sdk.contract.*
import flare_core_harmony_cangjie_sdk.api.modules.*
import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
public class DefaultDiagnosticsApi <: DiagnosticsApi {
    private let bridge: NativeBridge

    public init(bridge: NativeBridge) {
        this.bridge = bridge
    }

    public func getSdkVersion(): SdkVersion {
        let raw = bridge.invoke(descriptor: NativeCallMap.diagnosticsSdkVersion, requestJson: wireEncodeRequest("{}"))
        return sdkVersionFromJson(raw)
    }

    public func getFfiContractVersion(): FfiContractVersion {
        let raw = bridge.invoke(descriptor: NativeCallMap.diagnosticsFfiContractVersion, requestJson: wireEncodeRequest("{}"))
        return ffiContractVersionFromJson(raw)
    }

    public func getDataRoot(): DataRootResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.diagnosticsDataRoot, requestJson: wireEncodeRequest("{}"))
        return dataRootResponseFromJson(raw)
    }

    public func getRuntimeHealth(): RuntimeHealthResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.diagnosticsRuntimeHealth, requestJson: wireEncodeRequest("{}"))
        return runtimeHealthResponseFromJson(raw)
    }

    public func diagnoseReach(request: ReachDiagnosisRequest): ReachDiagnosis {
        throw Exception("FlareSdkException(code=capabilityUnavailable, operation=diagnostics.reach, message=diagnoseReach is not available on HarmonyOS yet.)")
    }
}
