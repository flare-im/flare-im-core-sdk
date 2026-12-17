// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/bridge_contract';
import type { DiagnosticsApi } from '../../api/modules/diagnostics';
import { DataRootResponse, FfiContractVersion, ReachDiagnosis, ReachDiagnosisRequest, RuntimeHealthResponse, SdkVersion } from '../../model';
import { invokeBool, invokeConversation, invokeConversationTimelineSnapshot, invokeHomeTimelineSnapshot, invokeList, invokeListConversations, invokeListMessages, invokeMap, invokeMessage, invokeSendAck, invokeVoid, sdkErrorPayloadFromError, withoutNullFields } from '../codec/nativeInvoke';
import { conversationFromJson, dataRootResponseFromJson, ffiContractVersionFromJson, listConversationsResponseFromJson, listMessagesResponseFromJson, listOfMaps, messageFromJson, reachDiagnosisRequestToMap, sdkVersionFromJson, sendAckFromJson, sendMessageRequestToMap } from '../codec/wireCodec';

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
    return await invokeMap(this.bridge, NativeCallMap.diagnosticsRuntimeHealth) as unknown as RuntimeHealthResponse;
  }

  async diagnoseReach(request: ReachDiagnosisRequest): Promise<ReachDiagnosis> {
    return await invokeMap(this.bridge, NativeCallMap.diagnosticsReach, reachDiagnosisRequestToMap(request)) as unknown as ReachDiagnosis;
  }
}
