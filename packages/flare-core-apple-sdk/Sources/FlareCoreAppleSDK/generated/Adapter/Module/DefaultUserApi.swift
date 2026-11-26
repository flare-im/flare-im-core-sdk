import Foundation

/// GENERATED. Do not edit by hand.
public final class DefaultUserApi: UserApiProtocol {
    private let bridge: any NativeBridgeProtocol

    public init(bridge: any NativeBridgeProtocol) {
        self.bridge = bridge
    }

    public func upsertUserProfiles(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.userUpsertProfiles, request: AnySendable(request))
    }
}
