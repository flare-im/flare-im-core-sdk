import Foundation
import XCTest
@testable import FlareCoreAppleSDK

/// The timeline arrival vectors (`sdk-spec/golden/view/timeline-arrival.json`), shared by every platform package.
final class TimelineArrivalVectorTests: XCTestCase {
    private func vectors() throws -> [[String: Any]] {
        let url = URL(fileURLWithPath: #filePath)
            .deletingLastPathComponent()
            .deletingLastPathComponent()
            .deletingLastPathComponent()
            .deletingLastPathComponent()
            .deletingLastPathComponent()
            .appendingPathComponent("sdk-spec/golden/view/timeline-arrival.json")
        let vectors = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any])
        return try XCTUnwrap(vectors["cases"] as? [[String: Any]])
    }

    func testTheHostWindowFollowsTheArrivalVectors() throws {
        let cases = try vectors()
        XCTAssertFalse(cases.isEmpty)
        for vector in cases {
            let name = vector["name"] as? String ?? ""
            var state = TimelineViewState()
            for step in try XCTUnwrap(vector["steps"] as? [[String: Any]], name) {
                if let open = step["open"] {
                    try state.open(viewOpenResponseFromJson(jsonObjectMap(open)))
                } else if let event = step["event"] {
                    _ = try state.receive(viewUpdateFromJson(jsonObjectMap(event)))
                } else if let snapshot = step["snapshot"] {
                    _ = try state.replace(viewOpenResponseFromJson(jsonObjectMap(snapshot)))
                } else if let page = step["page"] {
                    state.paged(try timelineViewPageResponseFromJson(jsonObjectMap(page)))
                } else {
                    let expect = try XCTUnwrap(step["expect"] as? [String: Any], name)
                    XCTAssertEqual(try state.rows.map(timelineRowKey), expect["rows"] as? [String], name)
                    XCTAssertEqual(state.revision, (expect["revision"] as? NSNumber)?.uint64Value, name)
                    XCTAssertEqual(state.needsSnapshot, expect["needsSnapshot"] as? Bool, name)
                    XCTAssertEqual(state.hasOlder, expect["hasOlder"] as? Bool, name)
                    XCTAssertEqual(state.hasNewer, expect["hasNewer"] as? Bool, name)
                    XCTAssertEqual(state.attachedToLatest, expect["attachedToLatest"] as? Bool, name)
                    if let checkpoint = expect["freshness"] as? [String: Any] {
                        XCTAssertEqual(state.freshness?.firstSyncComplete, checkpoint["firstSyncComplete"] as? Bool, name)
                        XCTAssertEqual(state.freshness?.localVersion, (checkpoint["localVersion"] as? NSNumber)?.uint64Value, name)
                        XCTAssertEqual(state.freshness?.lastSyncedAt, (checkpoint["lastSyncedAt"] as? NSNumber)?.uint64Value, name)
                    }
                }
            }
        }
    }

    func testAMessageWithoutItsRowKeyIsRefused() throws {
        let open = try XCTUnwrap((try vectors().first?["steps"] as? [[String: Any]])?.first { $0["open"] != nil }?["open"] as? [String: Any])
        let data = try XCTUnwrap((open["snapshot"] as? [String: Any])?["data"] as? [String: Any])
        var row = try XCTUnwrap((data["messages"] as? [[String: Any]])?.first)
        row["timelineKey"] = ""
        XCTAssertThrowsError(try timelineRowKey(messageFromJson(row)))
    }
}
