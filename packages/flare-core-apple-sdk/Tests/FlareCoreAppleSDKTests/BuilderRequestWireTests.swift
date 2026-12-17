import XCTest
@testable import FlareCoreAppleSDK

/// The message builders send each request through a hand-written codec. A field it forgets never
/// reaches the core: 「原图」 was dropped this way, so every picture was compressed.
final class BuilderRequestWireTests: XCTestCase {

    func testAnImageRequestCarriesSendOriginal() {
        let request = BuildImageMessageRequest(
            conversationId: "conv-1",
            source: MediaSource(kind: .path, value: "/tmp/a.jpg"),
            sendOriginal: true
        )
        XCTAssertEqual(buildImageMessageRequestToMap(request)["sendOriginal"]?.value as? Bool, true)

        let compressed = BuildImageMessageRequest(conversationId: "conv-1", source: MediaSource(kind: .path, value: "/tmp/a.jpg"))
        XCTAssertEqual(buildImageMessageRequestToMap(compressed)["sendOriginal"]?.value as? Bool, false)
    }

    func testAnAlbumCarriesOneOriginalChoice() {
        let payload = ImageGroupContentPayload(images: [ImageGroupItem(source: MediaSource(kind: .path, value: "/tmp/a.jpg"))])
        for choice in [true, nil] as [Bool?] {
            let request = BuildImageGroupMessageRequest(conversationId: "conv-1", payload: payload, sendOriginal: choice)
            XCTAssertEqual(buildImageGroupMessageRequestToMap(request)["sendOriginal"]?.value as? Bool, choice ?? false)
        }
    }

    func testATextRequestCarriesMentions() {
        let request = BuildTextMessageRequest(conversationId: "conv-1", text: "hi", mentionUsers: ["u-2"], mentionAll: true)
        let wire = buildTextMessageRequestToMap(request)
        XCTAssertEqual(wire["mentionUsers"]?.value as? [String], ["u-2"])
        XCTAssertEqual(wire["mentionAll"]?.value as? Bool, true)
    }
}
