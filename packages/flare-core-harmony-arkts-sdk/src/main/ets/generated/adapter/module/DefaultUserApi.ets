// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/BridgeContract';
import type { UserApi } from '../../api/modules/user';
import { invokeVoid } from '../codec/NativeInvoke';

export class DefaultUserApi implements UserApi {
  constructor(private readonly bridge: NativeBridge) {}

  async upsertUserProfiles(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.userUpsertProfiles, request);
  }
}
