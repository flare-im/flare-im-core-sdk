import Foundation

/// GENERATED. Do not edit by hand.
public final class DefaultLifecycleApi: LifecycleApiProtocol {
    private let bridge: any NativeBridgeProtocol

    public init(bridge: any NativeBridgeProtocol) {
        self.bridge = bridge
    }

    public func setAppState(_ request: SetAppStateRequest) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.lifecycleSetAppState, request: AnySendable(setAppStateRequestToMap(request)))
    }

    public func wake(_ request: WakeRequest) async throws -> WakeResult {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.lifecycleWake, request: wakeRequestToMap(request))
        return try wakeResultFromJson(raw)
    }

    public func reportReachFacts(_ request: ReachFacts) async throws -> ReachPlan {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.lifecycleReportReachFacts, request: reachFactsToMap(request))
        return try reachPlanFromJson(raw)
    }
}
