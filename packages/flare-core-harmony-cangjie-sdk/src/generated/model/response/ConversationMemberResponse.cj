package flare_core_harmony_cangjie_sdk.model.response

import flare_core_harmony_cangjie_sdk.model.entity.ConversationParticipant
import flare_core_harmony_cangjie_sdk.model.entity.TimelineFreshness

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// The locally projected participant, absent when the member is unknown to this account.
public class ConversationMemberResponse {
    // wire: `member`. Optional. 
    public let member: ?ConversationParticipant
    // wire: `freshness`. Last completed synchronization checkpoint for this projection.
    public let freshness: TimelineFreshness

    public init(member!: ?ConversationParticipant, freshness!: TimelineFreshness) {
        this.member = member
        this.freshness = freshness
    }
}
