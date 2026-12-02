package com.flare.im

import com.flare.im.adapter.codec.sendConfirmationFromJson
import com.flare.im.bridge.FlareSdkException
import com.flare.im.model.entity.SendConfirmationState
import java.io.File
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertThrows
import org.junit.Test

class SendConfirmationWireTest {
    @Test
    fun nativeSequenceStaysExactAndFloatingPointValuesAreRejected() {
        val path = "sdk-spec/golden/responses/message_await_confirmation.json"
        val fixture = generateSequence(File(".").absoluteFile) { it.parentFile }
            .map { File(it, path) }
            .first { it.isFile }
        val json = JSONObject(fixture.readText())
        val response = json.keys().asSequence().associateWith(json::get)

        val confirmation = sendConfirmationFromJson(response)
        assertEquals(SendConfirmationState.PERSISTED, confirmation.state)
        assertEquals("msg-1", confirmation.serverId)
        assertEquals(9_007_199_254_740_993L, confirmation.conversationSeq)
        assertThrows(FlareSdkException::class.java) {
            sendConfirmationFromJson(response + ("conversationSeq" to Long.MAX_VALUE.toDouble()))
        }
    }
}
