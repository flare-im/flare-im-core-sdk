package com.flare.im

import com.flare.im.adapter.codec.buildImageMessageRequestToMap
import com.flare.im.adapter.codec.buildTextMessageRequestToMap
import com.flare.im.model.command.message.build.BuildImageMessageRequest
import com.flare.im.model.command.message.build.BuildTextMessageRequest
import com.flare.im.model.entity.MediaSource
import com.flare.im.model.entity.MediaSourceKind
import org.junit.Assert.assertEquals
import org.junit.Test

/** The message builders send each request through a hand-written codec; a field it forgets never reaches the core. */
class BuilderRequestWireTest {
    private val source = MediaSource(kind = MediaSourceKind.PATH, value = "/tmp/a.jpg")

    @Test fun anImageRequestCarriesSendOriginal() {
        val original = BuildImageMessageRequest(conversationId = "conv-1", source = source, sendOriginal = true)
        assertEquals(true, buildImageMessageRequestToMap(original)["sendOriginal"])
        assertEquals(false, buildImageMessageRequestToMap(BuildImageMessageRequest(conversationId = "conv-1", source = source))["sendOriginal"])
    }

    @Test fun aTextRequestCarriesMentions() {
        val wire = buildTextMessageRequestToMap(
            BuildTextMessageRequest(conversationId = "conv-1", text = "hi", mentionUsers = listOf("u-2"), mentionAll = true),
        )
        assertEquals(listOf("u-2"), wire["mentionUsers"])
        assertEquals(true, wire["mentionAll"])
    }
}
