import Foundation

/// GENERATED. Do not edit by hand.
public final class DefaultConversationsApi: ConversationsApiProtocol {
    private let bridge: any NativeBridgeProtocol

    public init(bridge: any NativeBridgeProtocol) {
        self.bridge = bridge
    }

    public func listConversations() async throws -> ListConversationsResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationList, request: nil)
        return try listConversationsResponseFromJson(raw)
    }

    public func listConversationsByQuery(_ request: ConversationListQuery) async throws -> ListConversationsResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationListByQuery, request: conversationListQueryToMap(request))
        return try listConversationsResponseFromJson(raw)
    }

    public func listConversationsIncludingArchived() async throws -> ListConversationsResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationListIncludingArchived, request: nil)
        return try listConversationsResponseFromJson(raw)
    }

    public func getConversation(_ request: [String: AnySendable]) async throws -> ConversationLookupResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationGet, request: unwrapRequest(AnySendable(request)))
        return try conversationLookupResponseFromJson(raw)
    }

    public func getConversationMember(_ request: ConversationMemberRequest) async throws -> ConversationMemberResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationMember, request: conversationMemberRequestToMap(request))
        return try conversationMemberResponseFromJson(raw)
    }

    public func getOrCreateConversation(_ request: [String: AnySendable]) async throws -> Conversation {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationGetOrCreate, request: unwrapRequest(AnySendable(request)))
        if let first = listOfMaps(plainMap(raw)["conversations"]).first {
            return try conversationFromJson(first)
        }
        return try conversationFromJson(raw)
    }

    public func getOrCreateGroupConversationByUserIds(_ request: [String: AnySendable]) async throws -> Conversation {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationGetOrCreateGroupByUserIds, request: unwrapRequest(AnySendable(request)))
        if let first = listOfMaps(plainMap(raw)["conversations"]).first {
            return try conversationFromJson(first)
        }
        return try conversationFromJson(raw)
    }

    public func getMultipleConversations(_ request: [String: AnySendable]) async throws -> ListConversationsResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationGetMultiple, request: unwrapRequest(AnySendable(request)))
        return try listConversationsResponseFromJson(raw)
    }

    public func listConversationsPaginated(_ request: [String: AnySendable]) async throws -> ListConversationsResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationListPaginated, request: unwrapRequest(AnySendable(request)))
        return try listConversationsResponseFromJson(raw)
    }

    public func listRawConversations() async throws -> ListConversationsResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationListRaw, request: nil)
        return try listConversationsResponseFromJson(raw)
    }

    public func getTotalUnread() async throws -> ConversationTotalUnreadResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationTotalUnread, request: nil)
        let json = plainMap(raw)
        return ConversationTotalUnreadResponse(totalUnread: try intValue(json["totalUnread"]), freshness: try timelineFreshnessFromJson(json["freshness"]))
    }

    public func bootstrapHomeTimeline(_ request: BootstrapHomeTimelineRequest) async throws -> HomeTimelineSnapshot {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationBootstrapHome, request: bootstrapHomeTimelineRequestToMap(request))
        return try homeTimelineSnapshotFromJson(raw)
    }

    public func openConversationTimeline(_ request: OpenConversationTimelineRequest) async throws -> ConversationTimelineSnapshot {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.conversationOpenTimeline, request: openConversationTimelineRequestToMap(request))
        return try conversationTimelineSnapshotFromJson(raw)
    }

    public func markConversationRead(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.conversationMarkRead, request: AnySendable(request))
    }

    public func setConversationPinned(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.conversationSetPinned, request: AnySendable(request))
    }

    public func setConversationMuted(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.conversationSetMuted, request: AnySendable(request))
    }

    public func setConversationNotifyAll(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.conversationSetNotifyAll, request: AnySendable(request))
    }

    public func setConversationArchived(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.conversationSetArchived, request: AnySendable(request))
    }

    public func markConversationUnread(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.conversationMarkUnread, request: AnySendable(request))
    }

    public func deleteConversation(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.conversationDelete, request: AnySendable(request))
    }

    public func updateConversationDraft(_ request: UpdateConversationDraftRequest) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.conversationUpdateDraft, request: AnySendable(updateConversationDraftRequestToMap(request)))
    }

    public func clearLocalChatHistory(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.conversationClearLocalChatHistory, request: AnySendable(request))
    }

    public func clearChatHistoryForSelf(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.conversationClearChatHistoryForSelf, request: AnySendable(request))
    }
}
