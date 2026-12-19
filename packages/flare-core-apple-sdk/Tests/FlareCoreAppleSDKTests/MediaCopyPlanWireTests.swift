import Foundation
import XCTest
@testable import FlareCoreAppleSDK

private final class MediaCopyPlanMockBridge: NativeBridgeProtocol, @unchecked Sendable {
    let handler: (NativeCallDescriptor, AnySendable?) throws -> AnySendable

    init(handler: @escaping (NativeCallDescriptor, AnySendable?) throws -> AnySendable) {
        self.handler = handler
    }

    func invoke(_ descriptor: NativeCallDescriptor, request: AnySendable?) async throws -> AnySendable {
        try handler(descriptor, request)
    }
}

final class MediaCopyPlanWireTests: XCTestCase {

    func testPlanAttachmentsRoundTripThroughDefaultMediaApi() async throws {
        let bridge = MediaCopyPlanMockBridge { descriptor, request in
            XCTAssertEqual(descriptor.operation, "flare.media.plan_attachments")
            let payload = try XCTUnwrap(request?.value as? [String: Any])
            XCTAssertTrue(JSONSerialization.isValidJSONObject(payload))
            let candidates = try XCTUnwrap(payload["candidates"] as? [[String: Any]])
            XCTAssertEqual(candidates.count, 2)
            XCTAssertEqual(candidates[0]["name"] as? String, "image.png")
            XCTAssertNil(candidates[0]["mimeType"])
            XCTAssertEqual(candidates[0]["sizeBytes"] as? UInt64, 128)
            XCTAssertEqual(candidates[0]["headerBase64"] as? String, "iVBORw==")
            XCTAssertEqual(candidates[0]["source"] as? String, "paste")
            XCTAssertEqual(candidates[1]["name"] as? String, "clip.mp4")
            XCTAssertEqual(candidates[1]["mimeType"] as? String, "video/mp4")
            XCTAssertEqual(candidates[1]["sizeBytes"] as? UInt64, 4096)
            XCTAssertEqual(candidates[1]["headerBase64"] as? String, "AAAA")
            XCTAssertEqual(candidates[1]["source"] as? String, "drop")
            return AnySendable([
                "album": [0],
                "messages": [["index": 1, "kind": "video"]],
                "rejected": [
                    ["index": 9, "reasonCode": "flare.media.attachment_count_exceeded", "limit": 9],
                    ["index": 10, "reasonCode": "flare.media.attachment_empty"],
                ],
            ] as [String: Any])
        }

        let plan = try await DefaultMediaApi(bridge: bridge).planAttachments(
            PlanAttachmentsRequest(candidates: [
                AttachmentCandidate(name: "image.png", sizeBytes: 128, headerBase64: "iVBORw==", source: .paste),
                AttachmentCandidate(name: "clip.mp4", mimeType: "video/mp4", sizeBytes: 4096, headerBase64: "AAAA", source: .drop),
            ])
        )
        XCTAssertEqual(plan.album, [0])
        XCTAssertEqual(plan.messages.count, 1)
        XCTAssertEqual(plan.messages[0].index, 1)
        XCTAssertEqual(plan.messages[0].kind, .video)
        XCTAssertEqual(plan.rejected.count, 2)
        XCTAssertEqual(plan.rejected[0].limit, 9)
        XCTAssertNil(plan.rejected[1].limit)
    }

    func testCopyableImageRoundTripThroughDefaultMediaApi() async throws {
        let bridge = MediaCopyPlanMockBridge { descriptor, request in
            XCTAssertEqual(descriptor.operation, "flare.media.copyable_image")
            let payload = try XCTUnwrap(request?.value as? [String: Any])
            XCTAssertTrue(JSONSerialization.isValidJSONObject(payload))
            XCTAssertEqual(payload["messageId"] as? String, "quote")
            XCTAssertEqual(payload["imageIndex"] as? UInt32, 1)
            XCTAssertEqual(payload["quoted"] as? Bool, true)
            return AnySendable(["pngBase64": "iVBORw==", "width": 2, "height": 3] as [String: Any])
        }

        let image = try await DefaultMediaApi(bridge: bridge).copyableImage(
            CopyableImageRequest(messageId: "quote", imageIndex: 1, quoted: true)
        )
        XCTAssertEqual(image.pngBase64, "iVBORw==")
        XCTAssertEqual(image.width, 2)
        XCTAssertEqual(image.height, 3)
    }

    func testOptionalFieldsAreOmittedAndMalformedResponsesThrow() throws {
        let reqPlain = plainMap(copyableImageRequestToMap(CopyableImageRequest(messageId: "msg-1")))
        XCTAssertTrue(JSONSerialization.isValidJSONObject(reqPlain))
        XCTAssertEqual(reqPlain["messageId"] as? String, "msg-1")
        XCTAssertNil(reqPlain["imageIndex"])
        XCTAssertNil(reqPlain["quoted"])

        let selPlain = plainMap(planAttachmentsRequestToMap(PlanAttachmentsRequest(candidates: [
            AttachmentCandidate(name: "doc.pdf", sizeBytes: 10, headerBase64: "JVBERi0=", source: .selection),
        ])))
        XCTAssertTrue(JSONSerialization.isValidJSONObject(selPlain))
        let first = try XCTUnwrap((selPlain["candidates"] as? [[String: Any]])?.first)
        XCTAssertEqual(first["source"] as? String, "selection")
        XCTAssertNil(first["mimeType"])

        let jsonData = Data(#"{"album":[0,2],"messages":[{"index":1,"kind":"file"}],"rejected":[{"index":3,"reasonCode":"flare.media.attachment_empty","limit":null}]}"#.utf8)
        let parsed = try XCTUnwrap(JSONSerialization.jsonObject(with: jsonData) as? [String: Any])
        let decoded = try attachmentPlanFromJson(parsed.mapValues(AnySendable.init))
        XCTAssertEqual(decoded.album, [0, 2])
        XCTAssertEqual(decoded.messages.first?.kind, .file)
        XCTAssertNil(decoded.rejected.first?.limit)

        XCTAssertThrowsError(try attachmentPlanFromJson([
            "album": AnySendable([-1]),
            "messages": AnySendable([] as [Any]),
            "rejected": AnySendable([] as [Any]),
        ])) { XCTAssertEqual(($0 as? FlareSdkException)?.code, SdkErrorCodes.invalidParameter) }

        XCTAssertThrowsError(try attachmentPlanFromJson([
            "album": AnySendable([] as [Any]),
            "messages": AnySendable([["index": 0, "kind": "unknown"]]),
            "rejected": AnySendable([] as [Any]),
        ])) { XCTAssertEqual(($0 as? FlareSdkException)?.code, SdkErrorCodes.invalidParameter) }

        XCTAssertThrowsError(try copyableImageResponseFromJson([
            "pngBase64": AnySendable("iVBORw=="),
            "width": AnySendable(1.5),
            "height": AnySendable(3),
        ])) { XCTAssertEqual(($0 as? FlareSdkException)?.code, SdkErrorCodes.invalidParameter) }

        let boolWidthObj = try XCTUnwrap(JSONSerialization.jsonObject(with: Data(#"{"pngBase64":"iVBORw==","width":true,"height":3}"#.utf8)) as? [String: Any])
        XCTAssertThrowsError(try copyableImageResponseFromJson(boolWidthObj.mapValues(AnySendable.init))) {
            XCTAssertEqual(($0 as? FlareSdkException)?.code, SdkErrorCodes.invalidParameter)
        }

        XCTAssertThrowsError(try copyableImageResponseFromJson([
            "pngBase64": AnySendable("iVBORw=="),
            "width": AnySendable(UInt64(UInt32.max) + 1),
            "height": AnySendable(3),
        ])) { XCTAssertEqual(($0 as? FlareSdkException)?.code, SdkErrorCodes.invalidParameter) }
    }
}
