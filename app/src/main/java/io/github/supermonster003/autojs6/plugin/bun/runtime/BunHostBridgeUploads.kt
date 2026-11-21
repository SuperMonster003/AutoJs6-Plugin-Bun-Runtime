package io.github.supermonster003.autojs6.plugin.bun.runtime

import org.autojs.plugin.bun.runtime.api.BunRuntimeContract
import java.io.File
import java.io.FileInputStream
import java.io.IOException
import java.io.InputStreamReader
import java.nio.charset.CharacterCodingException
import java.nio.charset.CodingErrorAction
import java.util.concurrent.atomic.AtomicLong

/** One request body of `POST /v1/upload/<capability>`, spooled to [file] in the private upload directory. */
internal class BunHostBridgeUpload(val file: File, val byteCount: Long)

/**
 * The call upload channel of one execution (3-Paper PDF Q320 (c)): when the host offers it, request bodies of
 * `POST /v1/upload/<capability>` are streamed into [directory] instead of memory, bounded by [maxBytes]. The directory
 * lives below the private bridge directory (0700), so only this plugin and its runtime process read it; the host gets
 * each file as a read-only descriptor and the plugin unlinks the file as soon as the descriptor is open. [close] removes
 * whatever is left when the execution ends, and [pruneStale] the directories of plugin processes that were killed.
 */
internal class BunHostBridgeUploadSpool(val directory: File, val maxBytes: Long) {
    private val sequence = AtomicLong(0)

    fun newFile(): File = File(directory, "request-${sequence.incrementAndGet()}.json")

    fun close() {
        directory.deleteRecursively()
    }

    companion object {
        private val directoryPattern = Regex("uploads-([0-9]{1,10})-[0-9a-f]{1,32}")

        /** The upload directory of process [pid]; the pid lets a later process remove it once that process is gone. */
        fun directoryName(pid: Int, random: String) = "uploads-$pid-$random"

        /**
         * Removes the upload directories under [parent] whose process no longer runs ([isLive] false). Executions of a
         * live process remove their own directories when they end; the directories of a killed process stay until the
         * next execution starts here. Returns the number of directories removed.
         */
        fun pruneStale(parent: File, isLive: (Int) -> Boolean): Int {
            var removed = 0
            parent.listFiles()?.forEach { child ->
                val pid = directoryPattern.matchEntire(child.name)?.groupValues?.get(1)?.toIntOrNull() ?: return@forEach
                if (child.isDirectory && !isLive(pid) && child.deleteRecursively()) removed++
            }
            return removed
        }

        /** Whether process [pid] is a process of [ownPackage] (`/proc/<pid>/cmdline` holds the process name). */
        fun processRunsPackage(pid: Int, ownPackage: String): Boolean {
            if (pid <= 0 || ownPackage.isEmpty()) return false
            val name = try {
                // /proc files report a length of 0, so read up to the end instead of by length.
                FileInputStream("/proc/$pid/cmdline").use { input ->
                    val buffer = ByteArray(256)
                    var length = 0
                    while (length < buffer.size) {
                        val read = input.read(buffer, length, buffer.size - length)
                        if (read <= 0) break
                        length += read
                    }
                    val end = (0 until length).firstOrNull { buffer[it] == 0.toByte() } ?: length
                    String(buffer, 0, end, Charsets.UTF_8)
                }
            } catch (error: IOException) {
                return false
            }
            return name == ownPackage || name.startsWith("$ownPackage:")
        }

        /**
         * The same checks as an inline body, streamed: valid UTF-8 whose outermost non-blank characters are the braces
         * of a JSON object. The payload itself stays opaque; the host parses and checks it.
         */
        fun checkRequestObject(upload: BunHostBridgeUpload) {
            if (upload.byteCount <= 0L) {
                throw BunHostCallException(BunRuntimeContract.HOST_CALL_ERROR_INVALID_REQUEST, "Uploaded request is empty")
            }
            var seen = false
            var first = ' '
            var last = ' '
            try {
                val decoder = Charsets.UTF_8.newDecoder()
                    .onMalformedInput(CodingErrorAction.REPORT)
                    .onUnmappableCharacter(CodingErrorAction.REPORT)
                InputStreamReader(FileInputStream(upload.file), decoder).use { reader ->
                    val buffer = CharArray(64 * 1024)
                    while (true) {
                        val count = reader.read(buffer)
                        if (count < 0) break
                        for (index in 0 until count) {
                            val character = buffer[index]
                            if (character.isWhitespace()) continue
                            if (!seen) {
                                seen = true
                                first = character
                            }
                            last = character
                        }
                    }
                }
            } catch (error: CharacterCodingException) {
                throw BunHostCallException(BunRuntimeContract.HOST_CALL_ERROR_INVALID_REQUEST, "Uploaded request is not valid UTF-8")
            } catch (error: IOException) {
                throw BunHostCallException(BunRuntimeContract.HOST_CALL_ERROR_INTERNAL, "Uploaded request could not be read")
            }
            if (first != '{' || last != '}') {
                throw BunHostCallException(BunRuntimeContract.HOST_CALL_ERROR_INVALID_REQUEST, "Uploaded request must be a JSON object")
            }
        }
    }
}
