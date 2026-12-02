import Foundation

/// GENERATED. Do not edit by hand.
/// Opaque process-local native handle. Release it only through the owning bridge.
public struct CreateClientResponse: Codable, Sendable {
    /// wire: `handle`. 
    public let handle: UInt64

    public init(handle: UInt64 = 0) {
        self.handle = handle
    }
}
