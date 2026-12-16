// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/BridgeContract';
import { SdkErrorCodes } from '../../contract/SdkContract';
import { FlareSdkException } from '../../bridge/FlareSdkException';
import type { LifecycleApi } from '../../api/modules/lifecycle';
import type { SetAppStateRequest, WakeRequest, WakeResult } from '../../model';
import { invokeVoid } from '../codec/NativeInvoke';
import { setAppStateRequestToMap } from '../codec/WireCodec';

export class DefaultLifecycleApi implements LifecycleApi {
  constructor(private readonly bridge: NativeBridge) {}

  async setAppState(request: SetAppStateRequest): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.lifecycleSetAppState, setAppStateRequestToMap(request));
  }

  async wake(request: WakeRequest): Promise<WakeResult> {
    throw new FlareSdkException(
      SdkErrorCodes.capabilityUnavailable,
      'wake is not available on HarmonyOS yet',
      "lifecycle.wake",
    );
  }
}
