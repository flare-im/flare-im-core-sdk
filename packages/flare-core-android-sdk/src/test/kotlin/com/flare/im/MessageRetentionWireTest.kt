package com.flare.im

import com.flare.im.adapter.codec.messageFromJson
import com.flare.im.adapter.codec.messageToWireMap
import com.flare.im.adapter.codec.sendMessageRequestToMap
import com.flare.im.bridge.FlareSdkException
import com.flare.im.model.command.message.SendMessageRequest
import com.flare.im.model.entity.ContentVisibility
import com.flare.im.model.entity.MessageRetentionLifecycle
import org.junit.Assert.*
import org.junit.Test

class MessageRetentionWireTest {
    private val row = mapOf(
        "clientMsgId" to "local", "serverId" to "server", "conversationId" to "chat", "conversationSeq" to 4L,
        "conversationType" to 1, "channelId" to "", "messageType" to 1, "status" to 2, "source" to 0,
        "sender" to mapOf("kind" to "named", "text" to "Peer"), "senderId" to "peer",
        "attributes" to emptyMap<String, String>(), "extensions" to emptyMap<String, Any>(),
        "isEdited" to false, "isRead" to false, "isRecalled" to false, "mentionAll" to false,
        "mentionUsers" to emptyList<String>(), "reactions" to emptyList<Any>(), "version" to 1,
        "clientCreatedAt" to 10L, "createdAt" to 12L, "updatedAt" to 13L, "timelineSortTs" to 12L,
    )
    private val state = mapOf("lifecycle" to "active", "contentVisibility" to "hidden", "expireAt" to 23L)

    @Test fun readsViewerStateAndSendsOnlyTheRequestedPolicy() {
        val plain = messageFromJson(row)
        assertFalse(messageToWireMap(plain).containsKey("retentionPolicy"))
        val message = messageFromJson(row + mapOf("retentionPolicy" to "afterRead", "retentionState" to state))
        assertEquals("afterRead", message.retentionPolicy)
        assertEquals(MessageRetentionLifecycle.ACTIVE, message.retentionState?.lifecycle)
        assertEquals(ContentVisibility.HIDDEN, message.retentionState?.contentVisibility)
        assertEquals(23L, message.retentionState?.expireAt)
        val draft = sendMessageRequestToMap(SendMessageRequest(message))["message"] as Map<*, *>
        assertEquals("afterRead", draft["retentionPolicy"])
        assertFalse(draft.containsKey("retentionState"))
    }

    @Test fun malformedStatesAreNotDecodedAsOrdinaryContent() {
        for (bad in listOf("lifecycle" to "future", "contentVisibility" to "open", "expireAt" to -1)) {
            assertThrows(FlareSdkException::class.java) { messageFromJson(row + ("retentionState" to (state + bad))) }
        }
        assertThrows(FlareSdkException::class.java) { messageFromJson(row + ("retentionPolicy" to true)) }
    }
}
