package com.flare.im

import com.flare.im.adapter.codec.attachmentPlanFromJson
import com.flare.im.adapter.codec.copyableImageRequestToMap
import com.flare.im.adapter.codec.copyableImageResponseFromJson
import com.flare.im.adapter.codec.planAttachmentsRequestToMap
import com.flare.im.adapter.module.DefaultMediaApi
import com.flare.im.bridge.FlareSdkException
import com.flare.im.contract.NativeBridge
import com.flare.im.contract.NativeCallDescriptor
import com.flare.im.model.command.CopyableImageRequest
import com.flare.im.model.command.PlanAttachmentsRequest
import com.flare.im.model.entity.AttachmentCandidate
import com.flare.im.model.entity.AttachmentMessageKind
import com.flare.im.model.entity.AttachmentSource
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertThrows
import org.junit.Test

class MediaCopyPlanWireTest {
    @Test
    fun planAttachmentsAndCopyableImageRoundTripThroughDefaultMediaApi() = runBlocking {
        val bridge = object : NativeBridge {
            override suspend fun <T> invoke(descriptor: NativeCallDescriptor, request: Any?): T {
                @Suppress("UNCHECKED_CAST")
                return when (descriptor.operation) {
                    "flare.media.plan_attachments" -> {
                        assertEquals(
                            mapOf(
                                "candidates" to listOf(
                                    mapOf(
                                        "name" to "image.png",
                                        "sizeBytes" to 128L,
                                        "headerBase64" to "iVBORw==",
                                        "source" to "paste",
                                    ),
                                    mapOf(
                                        "name" to "clip.mp4",
                                        "mimeType" to "video/mp4",
                                        "sizeBytes" to 4096L,
                                        "headerBase64" to "AAAA",
                                        "source" to "drop",
                                    ),
                                ),
                            ),
                            request,
                        )
                        mapOf(
                            "album" to listOf(0),
                            "messages" to listOf(mapOf("index" to 1, "kind" to "video")),
                            "rejected" to listOf(
                                mapOf(
                                    "index" to 9,
                                    "reasonCode" to "flare.media.attachment_count_exceeded",
                                    "limit" to 9,
                                ),
                                mapOf(
                                    "index" to 10,
                                    "reasonCode" to "flare.media.attachment_empty",
                                ),
                            ),
                        ) as T
                    }
                    "flare.media.copyable_image" -> {
                        assertEquals(
                            mapOf("messageId" to "quote", "imageIndex" to 1, "quoted" to true),
                            request,
                        )
                        mapOf("pngBase64" to "iVBORw==", "width" to 2, "height" to 3) as T
                    }
                    else -> error("unexpected operation: ${descriptor.operation}")
                }
            }
        }

        val media = DefaultMediaApi(bridge)
        val plan = media.planAttachments(
            PlanAttachmentsRequest(
                candidates = listOf(
                    AttachmentCandidate(
                        name = "image.png",
                        sizeBytes = 128L,
                        headerBase64 = "iVBORw==",
                        source = AttachmentSource.PASTE,
                    ),
                    AttachmentCandidate(
                        name = "clip.mp4",
                        mimeType = "video/mp4",
                        sizeBytes = 4096L,
                        headerBase64 = "AAAA",
                        source = AttachmentSource.DROP,
                    ),
                ),
            ),
        )
        assertEquals(listOf(0), plan.album)
        assertEquals(1, plan.messages.size)
        assertEquals(1, plan.messages[0].index)
        assertEquals(AttachmentMessageKind.VIDEO, plan.messages[0].kind)
        assertEquals(2, plan.rejected.size)
        assertEquals(9, plan.rejected[0].limit)
        assertNull(plan.rejected[1].limit)

        val image = media.copyableImage(
            CopyableImageRequest(messageId = "quote", imageIndex = 1, quoted = true),
        )
        assertEquals("iVBORw==", image.pngBase64)
        assertEquals(2, image.width)
        assertEquals(3, image.height)
    }

    @Test
    fun optionalFieldsAreOmittedAndMalformedResponsesThrow() {
        val reqMap = copyableImageRequestToMap(CopyableImageRequest(messageId = "msg-1"))
        assertEquals(mapOf("messageId" to "msg-1"), reqMap)
        assertFalse(reqMap.containsKey("imageIndex"))
        assertFalse(reqMap.containsKey("quoted"))

        val selMap = planAttachmentsRequestToMap(
            PlanAttachmentsRequest(
                candidates = listOf(
                    AttachmentCandidate(
                        name = "doc.pdf",
                        sizeBytes = 10L,
                        headerBase64 = "JVBERi0=",
                        source = AttachmentSource.SELECTION,
                    ),
                ),
            ),
        )
        @Suppress("UNCHECKED_CAST")
        val firstCandidate = (selMap["candidates"] as List<Map<String, Any?>>).single()
        assertEquals("selection", firstCandidate["source"])
        assertFalse(firstCandidate.containsKey("mimeType"))

        assertThrows(FlareSdkException::class.java) {
            attachmentPlanFromJson(
                mapOf(
                    "album" to listOf(-1),
                    "messages" to emptyList<Any>(),
                    "rejected" to emptyList<Any>(),
                ),
            )
        }
        assertThrows(FlareSdkException::class.java) {
            attachmentPlanFromJson(
                mapOf(
                    "album" to emptyList<Any>(),
                    "messages" to listOf(mapOf("index" to 0, "kind" to "unknown")),
                    "rejected" to emptyList<Any>(),
                ),
            )
        }
        assertThrows(FlareSdkException::class.java) {
            copyableImageResponseFromJson(mapOf("pngBase64" to "iVBORw==", "width" to 1.5, "height" to 3))
        }
    }
}
