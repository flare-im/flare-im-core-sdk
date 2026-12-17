package flare_core_harmony_cangjie_sdk.adapter

import flare_core_harmony_cangjie_sdk.contract.*
import flare_core_harmony_cangjie_sdk.api.modules.*
import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
public class DefaultLifecycleApi <: LifecycleApi {
    private let bridge: NativeBridge

    public init(bridge: NativeBridge) {
        this.bridge = bridge
    }

    public func setAppState(request: SetAppStateRequest): Unit {
        let _ignored = bridge.invoke(descriptor: NativeCallMap.lifecycleSetAppState, requestJson: wireEncodeRequest(setAppStateRequestToJson(request)))
    }

    public func wake(request: WakeRequest): WakeResult {
        throw Exception("FlareSdkException(code=capabilityUnavailable, operation=lifecycle.wake, message=wake is not available on HarmonyOS yet.)")
    }

    public func reportReachFacts(request: ReachFacts): ReachPlan {
        throw Exception("FlareSdkException(code=capabilityUnavailable, operation=lifecycle.report_reach_facts, message=reportReachFacts is not available on HarmonyOS yet.)")
    }
}
