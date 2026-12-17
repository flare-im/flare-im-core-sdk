// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/BridgeContract';
import { SdkErrorCodes } from '../../contract/SdkContract';
import { FlareSdkException } from '../../bridge/FlareSdkException';
import type { DiagnosticsApi } from '../../api/modules/diagnostics';
import type { DataRootResponse, FfiContractVersion, ReachDiagnosis, ReachDiagnosisRequest, RuntimeHealthResponse, SdkVersion } from '../../model';
import { invokeMap } from '../codec/NativeInvoke';
import { dataRootResponseFromJson, ffiContractVersionFromJson, runtimeHealthResponseFromJson, sdkVersionFromJson } from '../codec/WireCodec';

export class DefaultDiagnosticsApi implements DiagnosticsApi {
  constructor(private readonly bridge: NativeBridge) {}

  async getSdkVersion(): Promise<SdkVersion> {
    const raw = await invokeMap(this.bridge, NativeCallMap.diagnosticsSdkVersion);
    return sdkVersionFromJson(raw);
  }

  async getFfiContractVersion(): Promise<FfiContractVersion> {
    const raw = await invokeMap(this.bridge, NativeCallMap.diagnosticsFfiContractVersion);
    return ffiContractVersionFromJson(raw);
  }

  async getDataRoot(): Promise<DataRootResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.diagnosticsDataRoot);
    return dataRootResponseFromJson(raw);
  }

  async getRuntimeHealth(): Promise<RuntimeHealthResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.diagnosticsRuntimeHealth);
    return runtimeHealthResponseFromJson(raw);
  }

  async diagnoseReach(request: ReachDiagnosisRequest): Promise<ReachDiagnosis> {
    throw new FlareSdkException(
      SdkErrorCodes.capabilityUnavailable,
      'diagnoseReach is not available on HarmonyOS yet',
      "diagnostics.reach",
    );
  }
}
