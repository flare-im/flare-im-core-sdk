package com.flare.im

import com.flare.im.bridge.JniNativeBridge
import org.json.JSONObject
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNull

class NativeJsonResponseTest {
    @Test
    fun keepsEveryTopLevelJsonShape() {
        assertEquals("flareim://open?u=fixture", JniNativeBridge.decodeJsonValue("\"flareim://open?u=fixture\""))
        assertEquals(listOf("item", true), JniNativeBridge.decodeJsonValue("[\"item\",true]"))
        assertEquals(mapOf("value" to 7), JniNativeBridge.decodeJsonValue("{\"value\":7}"))
        assertEquals(false, JniNativeBridge.decodeJsonValue("false"))
        assertNull(JniNativeBridge.decodeJsonValue("null"))
        assertNull(JniNativeBridge.decodeJsonValue(""))
        assertEquals(9007199254740993L, JniNativeBridge.decodeJsonValue("9007199254740993"))
        val escaped = "quote\" slash\\ newline\n\u6587"
        assertEquals(escaped, JniNativeBridge.decodeJsonValue(JSONObject.quote(escaped)))
    }

    @Test
    fun rejectsInvalidJsonWithoutExposingThePayload() {
        for (raw in listOf("private-unexpected-value", "\"one\" \"two\"", "01", " ", "{\"unterminated\":")) {
            val failure = assertFailsWith<IllegalArgumentException> { JniNativeBridge.decodeJsonValue(raw) }
            assertEquals("Invalid SDK JSON response", failure.message)
            assertNull(failure.cause)
        }
    }
}
