// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/BridgeContract';
import type { PresenceApi } from '../../api/modules/presence';
import type { BatchGetUserPresenceResponse, UserPresence } from '../../model';
import { invokeMap, invokeVoid } from '../codec/NativeInvoke';
import { batchGetUserPresenceResponseFromJson, userPresenceFromJson } from '../codec/WireCodec';

export class DefaultPresenceApi implements PresenceApi {
  constructor(private readonly bridge: NativeBridge) {}

  async getUserPresence(request: Record<string, Object>): Promise<UserPresence> {
    const raw = await invokeMap(this.bridge, NativeCallMap.presenceGet, request);
    return userPresenceFromJson(raw);
  }

  async batchGetUserPresence(request: Record<string, Object>): Promise<BatchGetUserPresenceResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.presenceBatchGet, request);
    return batchGetUserPresenceResponseFromJson(raw);
  }

  async subscribeUserPresence(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.presenceSubscribe, request);
  }
}
