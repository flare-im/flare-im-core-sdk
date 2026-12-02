package com.flare.im

import com.flare.im.adapter.DefaultFlareImClient
import com.flare.im.adapter.module.DefaultEventsApi
import com.flare.im.bridge.ConnectTokenRefreshRouter
import com.flare.im.bridge.FlareAppInfo
import com.flare.im.bridge.FlareSdkException
import com.flare.im.bridge.NetworkUncertainException
import com.flare.im.bridge.OverloadedException
import com.flare.im.bridge.UpgradeRequiredException
import com.flare.im.contract.ConnectTokenRefresher
import com.flare.im.contract.SdkErrorCodes
import com.flare.im.listener.FlareImEventListener
import com.flare.im.model.command.CompleteConnectTokenRefreshRequest
import com.flare.im.model.entity.ConnectionPhase
import com.flare.im.model.entity.ConnectionQuality
import com.flare.im.model.entity.ConnectionStatus
import com.flare.im.model.event.EventCode
import kotlinx.coroutines.delay
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Assert.fail
import org.junit.Test

class ConnectionContractTest {
    @Test
    fun connectTokenRefreshRequestRedactsDiagnosticsOnly() {
        val token = "test-refresh-value"
        val request = CompleteConnectTokenRefreshRequest(requestId = 9, token = token)
        assertFalse(request.toString().contains(token))
        assertTrue(request.toString().contains("<redacted>"))
        assertEquals(token, request.token)
    }

    // connection://status and access events

    /** The C ABI event: every field present, null without a value, plus `type` / `event`. */
    @Test
    fun connectionStatusEventDecodesWithNulls() {
        val events = DefaultEventsApi(RecordingBridge())
        var status: ConnectionStatus? = null
        events.onConnectionStatusChanged { status = it }

        events.emitNativeEvent(
            EventCode.CONNECTION_STATUS,
            mapOf(
                "type" to "connection", "event" to "status", "phase" to "reconnecting", "quality" to null,
                "endpointRevision" to 1, "protocol" to "quic",
                "rttMs" to null, "attempt" to 2, "nextRetryAt" to 1_762_250_000_000L, "reason" to null,
                "developmentMode" to false,
            ),
        )

        val decoded = status ?: error("no status")
        assertEquals(ConnectionPhase.RECONNECTING, decoded.phase)
        assertNull(decoded.quality)
        assertEquals(1, decoded.endpointRevision)
        assertEquals("quic", decoded.protocol)
        assertNull(decoded.rttMs)
        assertEquals(2, decoded.attempt)
        assertEquals(1_762_250_000_000L, decoded.nextRetryAt)
        assertNull(decoded.reason)
        assertFalse(decoded.developmentMode)
    }

    @Test
    fun extensionEventsWithObjectPayloadsReachTheExtensionListenerInOrder() {
        val events = DefaultEventsApi(RecordingBridge())
        val seen = mutableListOf<String>()
        val listened = mutableListOf<String>()
        val subscription = events.onExtensionEvent { seen += "${it.source}:${it.eventType}:${it.payload["state"]}" }
        events.addEventListener(object : FlareImEventListener {
            override fun onExtensionEvent(event: com.flare.im.model.event.ExtensionEvent) {
                listened += event.eventType
            }
        })

        fun state(value: String) = mapOf("source" to "update", "eventType" to "update.state", "payload" to mapOf("state" to value))
        events.emitNativeEvent(EventCode.EXTENSION, state("checking"))
        events.emitNativeEvent(EventCode.EXTENSION, mapOf("source" to "event", "eventType" to "message_delete", "payload" to listOf(8, 1)))
        events.emitNativeEvent(EventCode.EXTENSION, state("downloading"))
        subscription.unsubscribe()
        events.emitNativeEvent(EventCode.EXTENSION, state("ready"))

        assertEquals(listOf("update:update.state:checking", "update:update.state:downloading"), seen)
        assertEquals(listOf("update.state", "update.state", "update.state"), listened)
    }

    @Test
    fun onlineAndWaitingStatusesReachTheListener() {
        val events = DefaultEventsApi(RecordingBridge())
        val seen = mutableListOf<ConnectionStatus>()
        events.addEventListener(object : FlareImEventListener {
            override fun onConnectionStatusChanged(event: ConnectionStatus) {
                seen += event
            }
        })

        events.emitNativeEvent(EventCode.CONNECTION_STATUS, status("online", quality = "poor", rttMs = 412, developmentMode = true))
        events.emitNativeEvent(EventCode.CONNECTION_STATUS, status("waitingForNetwork"))
        events.emitNativeEvent(EventCode.CONNECTION_STATUS, status("actionRequired", reason = "upgradeRequired"))

        assertEquals(
            listOf(ConnectionPhase.ONLINE, ConnectionPhase.WAITING_FOR_NETWORK, ConnectionPhase.ACTION_REQUIRED),
            seen.map { it.phase },
        )
        assertEquals(ConnectionQuality.POOR, seen[0].quality)
        assertEquals(412, seen[0].rttMs)
        assertTrue(seen[0].developmentMode)
        assertEquals("upgradeRequired", seen[2].reason)
    }

    // typed errors

    @Test
    fun typedErrorsFromTheCAbiCode() {
        val overloaded = FlareSdkException.fromNative(12, "busy", null, null)
        assertTrue(overloaded is OverloadedException)
        assertEquals("OVERLOADED", overloaded.code)
        assertNull((overloaded as OverloadedException).retryAfterMs)
        assertTrue(FlareSdkException.fromNative(13, "old", null, "") is UpgradeRequiredException)
        assertTrue(FlareSdkException.fromNative(14, "unknown", null, null) is NetworkUncertainException)
        val other = FlareSdkException.fromNative(5, "down", null, null)
        assertFalse(other is OverloadedException || other is UpgradeRequiredException || other is NetworkUncertainException)
        assertEquals("native.5", other.code)
    }

    @Test
    fun typedErrorsFromTheStructuredCode() {
        val overloaded = FlareSdkException.fromNative(
            12, "busy", "connection.reconnect_now",
            """{"code":"OVERLOADED","reason":"sdk.overloaded","retryable":true,"retryAfterMs":1500}""",
        )
        assertTrue(overloaded is OverloadedException)
        assertEquals(1500L, (overloaded as OverloadedException).retryAfterMs)
        assertTrue(overloaded.retryable)
        assertEquals("connection.reconnect_now", overloaded.operation)
        assertTrue(
            FlareSdkException.fromNative(13, "old", null, """{"code":"UPGRADE_REQUIRED"}""") is UpgradeRequiredException,
        )
        assertTrue(FlareSdkException.create(SdkErrorCodes.NETWORKUNCERTAIN, "unknown") is NetworkUncertainException)
    }

    // connect token refresher

    @Test
    fun tokenRequestRoundTrip() {
        val router = ConnectTokenRefreshRouter()
        val answers = Answers()
        router.install(7, { "token-2" }, answers::add)

        router.request(7, 42)

        assertEquals(listOf(42L to "token-2"), answers.await(1))
    }

    @Test
    fun aThrowingOrBlankRefresherAnswersNone() {
        val router = ConnectTokenRefreshRouter()
        val answers = Answers()
        router.install(7, { throw IllegalStateException("no session") }, answers::add)
        router.install(8, { " " }, answers::add)
        router.install(9, { null }, answers::add)

        router.request(7, 1)
        router.request(8, 2)
        router.request(9, 3)

        val got = answers.await(3)
        assertEquals(setOf(1L, 2L, 3L), got.map { it.first }.toSet())
        assertTrue(got.all { it.second == null })
    }

    @Test
    fun aSlowRefresherIsAnsweredNoneAtTheDeadline() {
        val router = ConnectTokenRefreshRouter(timeoutMillis = 50)
        val answers = Answers()
        router.install(7, {
            delay(5_000)
            "late"
        }, answers::add)

        router.request(7, 3)

        assertEquals(listOf(3L to null), answers.await(1))
        Thread.sleep(100)
        assertEquals("answered once", 1, answers.all.size)
    }

    @Test
    fun aRemovedRefresherIsNotCalled() {
        val router = ConnectTokenRefreshRouter()
        val answers = Answers()
        router.install(7, { "token" }, answers::add)
        router.remove(7)

        router.request(7, 4)
        Thread.sleep(50)
        assertTrue(answers.all.isEmpty())
    }

    /** The client hands the host function to the bridge hook; null removes it. */
    @Test
    fun theClientHandsTheRefresherToTheBridge() = runBlocking {
        val bridge = RefresherBridge()
        val client = DefaultFlareImClient(bridge)

        client.setConnectTokenRefresher { "token-3" }
        val refresher = bridge.refresher
        assertNotNull(refresher)
        assertEquals("token-3", refresher!!.invoke())

        client.setConnectTokenRefresher(null)
        assertNull(bridge.refresher)
        assertEquals(2, bridge.calls)
    }

    /** A bridge without a refresh channel (a test double) reports capabilityUnavailable. */
    @Test
    fun aBridgeWithoutTheHookReportsCapabilityUnavailable() = runBlocking {
        val client = DefaultFlareImClient(RecordingBridge())
        try {
            client.setConnectTokenRefresher { null }
            fail("expected capabilityUnavailable")
        } catch (error: FlareSdkException) {
            assertEquals(SdkErrorCodes.CAPABILITYUNAVAILABLE, error.code)
        }
    }

    // app info

    @Test
    fun appInfoFillsMissingKeysOfTheAppObject() {
        val collected = FlareAppInfo(appVersion = "3.2.1", appBuild = 30201, distribution = "play", locale = "zh-Hant-TW")

        val channelOnly = collected.fill(mapOf("app" to mapOf("channel" to "stable")))
        @Suppress("UNCHECKED_CAST")
        val app = channelOnly["app"] as Map<String, Any?>
        assertEquals("stable", app["channel"])
        assertEquals("3.2.1", app["version"])
        assertEquals(30201L, app["build"])
        assertEquals("play", app["distribution"])
        assertEquals("zh-Hant-TW", app["locale"])

        val explicitLocale = collected.fill(mapOf("app" to mapOf("locale" to "en")))
        @Suppress("UNCHECKED_CAST")
        assertEquals("en", (explicitLocale["app"] as Map<String, Any?>)["locale"])

        val wrapped = collected.fill(mapOf("environment" to "production", "sdkConfig" to mapOf("app" to mapOf("version" to "3.2.1-hotfix"))))
        @Suppress("UNCHECKED_CAST")
        val wrappedApp = (wrapped["sdkConfig"] as Map<String, Any?>)["app"] as Map<String, Any?>
        assertEquals("3.2.1-hotfix", wrappedApp["version"])
        assertEquals(30201L, wrappedApp["build"])
        assertNull(wrapped["app"])

        assertNull(FlareAppInfo().fill(mapOf("tenantId" to "0"))["app"])
    }

    @Test
    fun distributionComesFromTheInstallSource() {
        assertEquals("play", FlareAppInfo.distributionOf("com.android.vending"))
        assertEquals("appgallery", FlareAppInfo.distributionOf("com.huawei.appmarket"))
        assertEquals("direct", FlareAppInfo.distributionOf("com.google.android.packageinstaller"))
        assertNull(FlareAppInfo.distributionOf("com.xiaomi.market"))
        assertNull(FlareAppInfo.distributionOf("com.android.shell"))
        assertNull(FlareAppInfo.distributionOf(null))
    }

    private fun status(
        phase: String,
        quality: String? = null,
        rttMs: Int? = null,
        reason: String? = null,
        developmentMode: Boolean = false,
    ): Map<String, Any?> = mapOf(
        "phase" to phase, "quality" to quality, "endpointRevision" to 1,
        "protocol" to null, "rttMs" to rttMs, "attempt" to 0, "nextRetryAt" to null, "reason" to reason,
        "developmentMode" to developmentMode,
    )
}

private class Answers {
    private val recorded = mutableListOf<Pair<Long, String?>>()

    val all: List<Pair<Long, String?>>
        get() = synchronized(recorded) { recorded.toList() }

    fun add(requestId: Long, token: String?) {
        synchronized(recorded) { recorded += requestId to token }
    }

    fun await(count: Int, timeoutMillis: Long = 2_000): List<Pair<Long, String?>> {
        val deadline = System.currentTimeMillis() + timeoutMillis
        while (all.size < count) {
            if (System.currentTimeMillis() > deadline) fail("expected $count answers, got ${all.size}")
            Thread.sleep(5)
        }
        return all
    }
}

/** Keeps the refresher the client hands over. */
private class RefresherBridge : com.flare.im.contract.NativeBridge {
    var refresher: ConnectTokenRefresher? = null
    var calls = 0

    override suspend fun <T> invoke(descriptor: com.flare.im.contract.NativeCallDescriptor, request: Any?): T {
        @Suppress("UNCHECKED_CAST")
        return null as T
    }

    override suspend fun setConnectTokenRefresher(refresher: ConnectTokenRefresher?) {
        this.refresher = refresher
        calls += 1
    }
}
