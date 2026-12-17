package flare_core_harmony_cangjie_sdk.api.modules

import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
// SDK version, FFI contract and background reach diagnostics.
public interface DiagnosticsApi {
    func getSdkVersion(): SdkVersion
    func getFfiContractVersion(): FfiContractVersion
    func getDataRoot(): DataRootResponse
    func getRuntimeHealth(): RuntimeHealthResponse
    func diagnoseReach(request: ReachDiagnosisRequest): ReachDiagnosis
}
