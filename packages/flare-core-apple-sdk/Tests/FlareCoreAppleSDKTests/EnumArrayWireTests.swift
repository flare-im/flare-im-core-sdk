import Foundation
import XCTest
@testable import FlareCoreAppleSDK

/// 枚举数组必须逐项编成 rawValue 字符串。
///
/// 原样放进请求时 JSONSerialization 判定整个请求不是合法 JSON，FfiJson.encode 退回 "{}"：
/// 类型筛选、会话类型筛选连同关键字、会话 ID、时间区间一起丢掉。
final class EnumArrayWireTests: XCTestCase {

    func testSearchKindsReachTheBridgeAsAFullRequest() async throws {
        let bridge = CapturingBridge()
        let query = MessageSearchQuery(conversationId: "c1", fromTime: 3, keyword: "test", kinds: [.image, .file], limit: 100, toTime: 8)
        _ = try? await DefaultMessagesApi(bridge: bridge).searchMessagesByQuery(query)

        let json = try XCTUnwrap(bridge.json)
        XCTAssertEqual(json["kinds"] as? [String], ["image", "file"])
        XCTAssertEqual(json["conversationId"] as? String, "c1")
        XCTAssertEqual(json["keyword"] as? String, "test")
        XCTAssertEqual(json["fromTime"] as? Int, 3)
        XCTAssertEqual(json["toTime"] as? Int, 8)
        XCTAssertEqual(json["limit"] as? Int, 100)
    }

    func testConversationTypesReachTheBridgeAsAFullRequest() async throws {
        let bridge = CapturingBridge()
        let query = ConversationListQuery(conversationTypes: [.group, .single], keyword: "k")
        _ = try? await DefaultConversationsApi(bridge: bridge).listConversationsByQuery(query)

        let json = try XCTUnwrap(bridge.json)
        XCTAssertEqual(json["conversationTypes"] as? [String], ["group", "single"])
        XCTAssertEqual(json["keyword"] as? String, "k")
    }
}

/// Encodes the request the way FfiNativeBridge does before the C call, then stops.
private final class CapturingBridge: NativeBridgeProtocol, @unchecked Sendable {
    var json: [String: Any]?

    func invoke(_ descriptor: NativeCallDescriptor, request: AnySendable?) async throws -> AnySendable {
        let params = FfiJson.asMap(request?.value)
        XCTAssertTrue(JSONSerialization.isValidJSONObject(params), "the bridge would send {} for \(descriptor.operation)")
        json = FfiJson.decode(FfiJson.encode(FfiWireBoundary.encodeRequest(params) ?? params)) as? [String: Any]
        throw CancellationError()
    }
}
