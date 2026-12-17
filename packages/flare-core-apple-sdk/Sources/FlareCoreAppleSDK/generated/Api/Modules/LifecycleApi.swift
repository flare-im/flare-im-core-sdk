import Foundation

/// GENERATED. Do not edit by hand.
/// Platform lifecycle signals the core needs (foreground and background, background wakes, background reach).
public protocol LifecycleApiProtocol: AnyObject {
    func setAppState(_ request: SetAppStateRequest) async throws -> Void
    func wake(_ request: WakeRequest) async throws -> WakeResult
    func reportReachFacts(_ request: ReachFacts) async throws -> ReachPlan
}
