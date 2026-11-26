package flare_core_harmony_cangjie_sdk.adapter

import flare_core_harmony_cangjie_sdk.contract.*
import flare_core_harmony_cangjie_sdk.api.modules.*
import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
public class DefaultUserApi <: UserApi {
    private let bridge: NativeBridge

    public init(bridge: NativeBridge) {
        this.bridge = bridge
    }

    public func upsertUserProfiles(requestJson: String): Unit {
        let _ignored = bridge.invoke(descriptor: NativeCallMap.userUpsertProfiles, requestJson: wireEncodeRequest(requestJson))
    }
}
