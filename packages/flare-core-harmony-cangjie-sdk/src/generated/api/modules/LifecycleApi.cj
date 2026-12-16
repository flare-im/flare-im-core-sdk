package flare_core_harmony_cangjie_sdk.api.modules

import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
// Platform lifecycle signals the core needs (foreground and background, background wakes).
public interface LifecycleApi {
    func setAppState(request: SetAppStateRequest): Unit
    func wake(request: WakeRequest): WakeResult
}
