package com.flare.im

import com.flare.im.adapter.codec.messageFromJson
import com.flare.im.adapter.codec.timelineViewPageResponseFromJson
import com.flare.im.adapter.codec.viewOpenResponseFromJson
import com.flare.im.adapter.codec.viewUpdateFromJson
import com.flare.im.adapter.view.TimelineViewState
import com.flare.im.adapter.view.timelineRowKey
import com.flare.im.bridge.FlareSdkException
import java.io.File
import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertThrows
import org.junit.Assert.assertTrue
import org.junit.Test

/** The timeline arrival vectors (`sdk-spec/golden/view/timeline-arrival.json`), shared by every platform package. */
class TimelineArrivalVectorTest {
    private fun plain(value: Any?): Any? = when (value) {
        null, JSONObject.NULL -> null
        is JSONObject -> value.keys().asSequence().associateWith { plain(value.get(it)) }
        is JSONArray -> List(value.length()) { plain(value.get(it)) }
        else -> value
    }

    private fun vectorFile(): File {
        val relative = "sdk-spec/golden/view/timeline-arrival.json"
        var dir: File? = File(".").absoluteFile
        while (dir != null) {
            val candidate = File(dir, relative)
            if (candidate.isFile) return candidate
            dir = dir.parentFile
        }
        error("$relative not found above ${File(".").absolutePath}")
    }

    @Test
    fun theHostWindowFollowsTheArrivalVectors() {
        val cases = JSONObject(vectorFile().readText()).getJSONArray("cases")
        assertTrue(cases.length() > 0)
        for (index in 0 until cases.length()) {
            val case = cases.getJSONObject(index)
            val name = case.getString("name")
            val state = TimelineViewState()
            @Suppress("UNCHECKED_CAST")
            val steps = plain(case.getJSONArray("steps")) as List<Map<String, Any?>>
            for (step in steps) {
                when {
                    "open" in step -> state.open(viewOpenResponseFromJson(step["open"]))
                    "event" in step -> state.receive(viewUpdateFromJson(step["event"]))
                    "snapshot" in step -> state.replace(viewOpenResponseFromJson(step["snapshot"]))
                    "page" in step -> state.paged(timelineViewPageResponseFromJson(step["page"]))
                    else -> {
                        @Suppress("UNCHECKED_CAST")
                        val expect = step["expect"] as Map<String, Any?>
                        assertEquals(name, expect["rows"], state.rows.map(::timelineRowKey))
                        assertEquals(name, (expect["revision"] as Number).toLong(), state.revision)
                        assertEquals(name, expect["needsSnapshot"], state.needsSnapshot)
                        assertEquals(name, expect["hasOlder"], state.hasOlder)
                        assertEquals(name, expect["hasNewer"], state.hasNewer)
                        assertEquals(name, expect["attachedToLatest"], state.attachedToLatest)
                        (expect["freshness"] as? Map<*, *>)?.let { checkpoint ->
                            assertEquals(name, checkpoint["firstSyncComplete"], state.freshness?.firstSyncComplete)
                            assertEquals(name, (checkpoint["localVersion"] as? Number)?.toLong(), state.freshness?.localVersion)
                            assertEquals(name, (checkpoint["lastSyncedAt"] as? Number)?.toLong(), state.freshness?.lastSyncedAt)
                        }
                    }
                }
            }
        }
    }

    @Test
    fun aMessageWithoutItsRowKeyIsRefused() {
        val case = JSONObject(vectorFile().readText()).getJSONArray("cases").getJSONObject(0)
        @Suppress("UNCHECKED_CAST")
        val steps = plain(case.getJSONArray("steps")) as List<Map<String, Any?>>
        @Suppress("UNCHECKED_CAST")
        val data = (steps.first { "open" in it }["open"] as Map<String, Any?>)["snapshot"]
            .let { (it as Map<String, Any?>)["data"] as Map<String, Any?> }
        @Suppress("UNCHECKED_CAST")
        val row = (data["messages"] as List<Map<String, Any?>>).first() + ("timelineKey" to "")
        assertThrows(FlareSdkException::class.java) { timelineRowKey(messageFromJson(row)) }
    }
}
