package io.github.supermonster003.autojs6.plugin.bun.runtime

import org.autojs.plugin.bun.runtime.api.BunRuntimeContract
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Assert.fail
import org.junit.Rule
import org.junit.Test
import org.junit.rules.TemporaryFolder
import java.io.ByteArrayInputStream
import java.io.File

/**
 * The plugin side of the call upload channel (3-Paper PDF Q320 (c)): the offer the host sends with a run, the spooled
 * bodies of `POST /v1/upload/<capability>`, the dispatcher route and the removal of upload directories of killed processes.
 */
class BunHostBridgeUploadTest {
    @get:Rule
    val temporary = TemporaryFolder()

    private val offer = """{"maxBytes":16859136,"operations":{"pdf.control":{"start":{"inlineMaxBytes":32768,"maxBytes":16842752}}}}"""

    @Test
    fun theOfferIsKeptOnlyAsABoundedObjectOfTheKnownVersion() {
        assertEquals(offer, BunExecutionRequestParser.parseHostCallUploadOffer(1, " $offer\n"))
        // Hosts without the channel, a later version and malformed offers keep every call inline; the run still starts.
        assertNull(BunExecutionRequestParser.parseHostCallUploadOffer(-1, null))
        assertNull(BunExecutionRequestParser.parseHostCallUploadOffer(1, null))
        assertNull(BunExecutionRequestParser.parseHostCallUploadOffer(2, offer))
        assertNull(BunExecutionRequestParser.parseHostCallUploadOffer(1, "[1]"))
        assertNull(BunExecutionRequestParser.parseHostCallUploadOffer(1, "{\"a\":\"\u0000\"}"))
        val huge = "{\"x\":\"" + "a".repeat(BunRuntimeContract.MAX_HOST_CALL_UPLOAD_OFFER_BYTES) + "\"}"
        assertNull(BunExecutionRequestParser.parseHostCallUploadOffer(1, huge))
    }

    @Test
    fun uploadBodiesAreSpooledUnderTheSpoolBoundAndOtherBodiesStayInline() {
        val spool = spool(maxBytes = 100_000)
        val body = "{\"method\":\"start\",\"args\":[\"" + "x".repeat(70_000) + "\"]}"
        val request = read("POST /v1/upload/pdf.control HTTP/1.1\r\nContent-Length: ${body.length}\r\n\r\n$body", spool)
        assertEquals("/v1/upload/pdf.control", request.path)
        assertEquals(0, request.body.size)
        val upload = request.upload!!
        assertEquals(body.length.toLong(), upload.byteCount)
        assertEquals(body, upload.file.readText())
        assertEquals(spool.directory, upload.file.parentFile)

        // The same size to an ordinary call is above the inline bound, and an upload above the spool bound is refused
        // from its Content-Length, before anything is written.
        assertRejected(413, "Request body exceeds 65536 bytes", "POST /v1/pdf.control HTTP/1.1\r\nContent-Length: ${body.length}\r\n\r\n$body", spool)
        assertRejected(413, "Request body exceeds 100000 bytes", "POST /v1/upload/pdf.control HTTP/1.1\r\nContent-Length: 100001\r\n\r\n", spool)
        // A truncated upload leaves no file behind.
        assertRejected(400, "Request body is truncated", "POST /v1/upload/pdf.control HTTP/1.1\r\nContent-Length: 50\r\n\r\n{\"a\":1}", spool)
        assertEquals(listOf(upload.file.name), spool.directory.list()!!.toList())
        // Without a spool (no offer) and for other methods, the upload path is read like any other request.
        val inline = read("POST /v1/upload/pdf.control HTTP/1.1\r\nContent-Length: 7\r\n\r\n{\"a\":1}", null)
        assertNull(inline.upload)
        assertEquals("{\"a\":1}", String(inline.body, Charsets.UTF_8))
        assertNull(read("GET /v1/upload/pdf.control HTTP/1.1\r\n\r\n", spool).upload)
        spool.close()
        assertFalse(spool.directory.exists())
    }

    @Test
    fun theUploadRouteKeepsTheGrantQuotaAndResultRules() {
        val uploads = mutableListOf<Pair<String, String>>()
        val invoker = object : BunHostBrokerInvoker {
            override fun invoke(callId: String, capability: String, requestJson: String) = """{"value":"inline"}"""
            override fun invokeUpload(callId: String, capability: String, upload: BunHostBridgeUpload): String {
                uploads += capability to upload.file.readText()
                return """{"value":{"id":"op-1"}}"""
            }
        }
        val dispatcher = BunHostBridgeDispatcher(listOf("pdf.control", "device.info"), invoker, maxCalls = 1, uploadOffer = offer)
        val body = """{"action":"start","method":"start","args":["client","fromText",["/sdcard/a.pdf","text"]],"timeoutMs":10000}"""
        val reply = dispatcher.handle(uploadRequest("pdf.control", body))
        assertEquals(200, reply.status)
        assertEquals("""{"ok":true,"capability":"pdf.control","result":{"value":{"id":"op-1"}}}""", reply.body)
        assertEquals(listOf("pdf.control" to body), uploads)
        // pdf.control is a streaming capability: uploads are not charged either.
        repeat(3) { assertEquals(200, dispatcher.handle(uploadRequest("pdf.control", body)).status) }
        assertEquals(0, dispatcher.relayedCalls)
        // A granted ordinary capability is charged; the host decides which capabilities take uploads.
        assertEquals(200, dispatcher.handle(uploadRequest("device.info", "{}")).status)
        assertEquals(429, dispatcher.handle(uploadRequest("device.info", "{}")).status)

        assertError(dispatcher.handle(uploadRequest("xlsx.control", body)), 403, "NOT_GRANTED")
        assertError(dispatcher.handle(uploadRequest("pdf.control", "[1]")), 400, "INVALID_REQUEST", "Uploaded request must be a JSON object")
        assertError(dispatcher.handle(uploadRequest("pdf.control", " ")), 400, "INVALID_REQUEST", "Uploaded request must be a JSON object")
        assertError(
            dispatcher.handle(uploadRequest("pdf.control", byteArrayOf('{'.code.toByte(), 0xC3.toByte(), '}'.code.toByte()))),
            400, "INVALID_REQUEST", "Uploaded request is not valid UTF-8",
        )
        assertError(dispatcher.handle(BunHostBridgeHttpRequest("POST", "/v1/upload/pdf.control", ByteArray(0))), 400, "INVALID_REQUEST")
        assertError(dispatcher.handle(BunHostBridgeHttpRequest("GET", "/v1/upload/pdf.control", ByteArray(0))), 405, "INVALID_REQUEST")
        assertEquals(400, dispatcher.handle(BunHostBridgeHttpRequest("POST", "/v1/upload/pdf", ByteArray(0))).status)
        assertEquals(5, uploads.size)

        // Without an offer the route answers INVALID_REQUEST and never reaches the host.
        val plain = BunHostBridgeDispatcher(listOf("pdf.control"), invoker)
        assertError(plain.handle(uploadRequest("pdf.control", body)), 400, "INVALID_REQUEST", "The host takes no uploaded calls in this execution")
        assertEquals(5, uploads.size)
        // An invoker without the upload path refuses it as well.
        val legacy = BunHostBridgeDispatcher(listOf("pdf.control"), BunHostBrokerInvoker { _, _, _ -> "{}" }, uploadOffer = offer)
        assertError(legacy.handle(uploadRequest("pdf.control", body)), 400, "INVALID_REQUEST", "Uploaded calls are not supported")
        dispatcher.close()
        assertError(dispatcher.handle(uploadRequest("pdf.control", body)), 503, "HOST_UNAVAILABLE")
    }

    @Test
    fun theInfoDocumentCarriesTheOfferOnlyWhenTheHostSentOne() {
        val plain = BunHostBridgeDispatcher(listOf("pdf.control"), BunHostBrokerInvoker { _, _, _ -> "{}" })
        val info = plain.handle(BunHostBridgeHttpRequest("GET", "/v1/info", ByteArray(0))).body
        assertTrue(info, info.endsWith("\"callTimeoutMillis\":10000}}"))
        assertFalse(info.contains("uploadOffer"))
        val offered = BunHostBridgeDispatcher(listOf("pdf.control"), BunHostBrokerInvoker { _, _, _ -> "{}" }, uploadOffer = offer)
        val body = offered.handle(BunHostBridgeHttpRequest("GET", "/v1/info", ByteArray(0))).body
        assertEquals(info.dropLast(1) + ",\"uploadOffer\":" + BunHostInfoSnapshot.quote(offer) + "}", body)
    }

    @Test
    fun uploadDirectoriesOfGoneProcessesAreRemoved() {
        val parent = temporary.newFolder("bun-bridge")
        val live = directory(parent, BunHostBridgeUploadSpool.directoryName(101, "a1b2c3"))
        val dead = directory(parent, BunHostBridgeUploadSpool.directoryName(202, "d4e5f6"))
        val other = directory(parent, "something-else")
        File(parent, "0123456789ab.sock").writeText("")
        assertEquals(1, BunHostBridgeUploadSpool.pruneStale(parent) { pid -> pid == 101 })
        assertTrue(live.isDirectory)
        assertFalse(dead.exists())
        assertTrue(other.isDirectory)
        assertTrue(File(parent, "0123456789ab.sock").isFile)
        assertFalse(BunHostBridgeUploadSpool.processRunsPackage(0, "io.github.example"))
        assertFalse(BunHostBridgeUploadSpool.processRunsPackage(999_999_999, "io.github.example"))
    }

    private fun spool(maxBytes: Long): BunHostBridgeUploadSpool {
        val directory = temporary.newFolder("uploads-1-abc")
        return BunHostBridgeUploadSpool(directory, maxBytes)
    }

    private fun directory(parent: File, name: String): File =
        File(parent, name).apply { assertTrue(mkdirs()); File(this, "request-1.json").writeText("{}") }

    private fun uploadRequest(capability: String, body: String) = uploadRequest(capability, body.toByteArray(Charsets.UTF_8))

    private fun uploadRequest(capability: String, body: ByteArray): BunHostBridgeHttpRequest {
        val file = temporary.newFile()
        file.writeBytes(body)
        return BunHostBridgeHttpRequest("POST", "/v1/upload/$capability", ByteArray(0), BunHostBridgeUpload(file, body.size.toLong()))
    }

    private fun read(text: String, spool: BunHostBridgeUploadSpool?): BunHostBridgeHttpRequest =
        BunHostBridgeHttp.readRequest(ByteArrayInputStream(text.toByteArray(Charsets.ISO_8859_1)), spool = spool)

    private fun assertRejected(status: Int, message: String, text: String, spool: BunHostBridgeUploadSpool?) {
        try {
            read(text, spool)
            fail("Expected $status: $message")
        } catch (error: BunHostBridgeHttpException) {
            assertEquals(status, error.status)
            assertEquals(message, error.message)
        }
    }

    private fun assertError(reply: BunHostBridgeReply, status: Int, code: String, message: String? = null) {
        assertEquals(reply.body, status, reply.status)
        assertTrue(reply.body, reply.body.contains("\"error\":{\"code\":\"$code\""))
        if (message != null) assertTrue(reply.body, reply.body.contains("\"message\":\"$message\""))
    }
}
