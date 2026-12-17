// GENERATED. Do not edit by hand.
// Module API: `diagnostics` — SDK version, FFI contract and background reach diagnostics.
import '../../model/model.dart';

/// SDK version, FFI contract and background reach diagnostics.
abstract interface class DiagnosticsApi {
  /// getSdkVersion maps to `flare_sdk_version` via `ffi-symbol`. Operation: `diagnostics.sdk_version`.
  Future<SdkVersion> getSdkVersion();
  /// getFfiContractVersion maps to `flare_sdk_ffi_contract_version` via `ffi-symbol`. Operation: `diagnostics.ffi_contract_version`.
  Future<FfiContractVersion> getFfiContractVersion();
  /// getDataRoot maps to `flare_sdk_data_root` via `ffi-symbol`. Operation: `diagnostics.data_root`.
  Future<DataRootResponse> getDataRoot();
  /// getRuntimeHealth maps to `flare_sdk_invoke_json` via `contract-invoke-json`. Operation: `diagnostics.runtime_health`.
  Future<RuntimeHealthResponse> getRuntimeHealth();
  /// diagnoseReach maps to `flare_sdk_invoke_json` via `contract-invoke-json`. Operation: `diagnostics.reach`.
  Future<ReachDiagnosis> diagnoseReach(ReachDiagnosisRequest request);
}
