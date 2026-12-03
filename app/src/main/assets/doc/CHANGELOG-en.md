******

### Release History

******

# v0.23.0

###### 2026/12/03

* `Feature` host.camera matches the camera module of AutoJs6 scripts (requires 3-Prism Camera 1.0.0 or later and AutoJs6 6.8.1 or later): list lenses, take pictures, and open a session to analyze frames one by one and control the flash, zoom, exposure and focus, with results returned as Promise values; each frame is recycled automatically when its callback ends, and when a script falls behind, newer frames replace older ones and are counted as dropped; only the new camera.control authorization is required: frame analysis and pictures need no image authorization (pictures are recycled with host.camera.recycle); samples/camera-frames.bun.js demonstrates frame analysis and taking a picture
* `Feature` When a camera session closes, the close event reports the reason (script, host, pluginUi, cameraDisconnected, policy, error); when the user takes over the camera in the 3-Prism Camera interface (pluginUi), the current execution ends, as in AutoJs6 scripts
* `Feature` host.video / host.audio match the video / audio modules of AutoJs6 scripts (requires AutoJs6 6.8.1 or later; processing such as trimming and converting also requires 3-Slate Studio): screen and sound recording, media info, trimming, concatenation, speed changes, transcoding, frame extraction, GIF conversion, mixing, subtitles and the other methods, plus their Async forms, return Promise values; onProgress in the options receives progress, and onStop runs after a recording ends; the new mediastudio.control authorization is required, screen recording also requires the screen.capture and screen.record authorizations, recording microphone sound (audio.record included) also requires the screen.record.microphone authorization, and recording playback sound also requires the screen.capture and screen.record.playback authorizations
* `Feature` host.speech.prepare / prepareAsync / release and host.speech.resident match the speech module of AutoJs6 scripts (requires AutoJs6 6.8.1 or later and a 3-Macaw Speech version that supports loading in advance and the resident wake word): prepare loads the speech engines in advance, with keepLoaded they stay loaded after the script ends, and release gives the kept engines back; host.speech.resident reads and writes the resident wake words and their actions, turns resident wake on or off, and receives hits through on('hit'); the existing speech.control authorization covers them, all results are Promise values, and when the plugin or AutoJs6 does not support them, the calls reject with FEATURE_UNAVAILABLE and host.speech.resident.enabled is false
* `Feature` host.pdf matches the pdf module of AutoJs6 scripts (requires 3-Paper PDF 1.0.0 or later and AutoJs6 6.8.1 or later): reading info, text, outlines and images, searching, rendering pages to images, merging (displayNames in the options sets the outline title of each file), splitting, extracting, deleting, reordering and rotating pages, creating PDF files from images, text or HTML, encryption and decryption, opening documents and the viewer and the other methods, plus their Async forms, return Promise values that cancel(), a signal (AbortSignal) or timeoutMs (milliseconds) in the options can stop, whichever of signal and timeoutMs comes first, and onProgress in the options receives progress; text returns {texts, pages, sources}, the outline array of outline also has truncated, true when the outline was too large and only its beginning came back, and render writes a PNG file by default or returns Base64 when encoding is 'base64', and the results of writing files carry warningCodes next to warnings (English notes), a fixed code per note so that scripts can show their own text by code (requires 3-Paper PDF 1.1.0, null with earlier versions); the new pdf.control authorization is required, and recognizing pages with OCR also requires the ocr.control authorization
* `Feature` host.pdf adds the methods of AutoJs6 scripts for reading and filling forms (forms, fillForm), watermarks (watermark), headers, footers and page numbers (stamp), adding a text layer (addTextLayer), compression (compress), editing the document information (setInfo) and outline (setOutline) and making searchable PDF files (makeSearchable), plus their Async forms, also on opened documents (requires 3-Paper PDF 1.1.0 or later; with 1.0.0 they reject with UNSUPPORTED and an upgrade hint); they use the pdf.control authorization, and makeSearchable also requires the ocr.control authorization; fields named signal or timeoutMs in the fillForm values are filled as form fields, not taken as cancellation options
* `Feature` Arguments of host.pdf above 32 KiB reach AutoJs6 through a private temporary file of the plugin automatically, so a long outline can be written back or a PDF generated from a long text; arguments take up to about 16 MiB, and larger ones fail with an error naming the limit (requires AutoJs6 6.8.1 or later)
* `Feature` host.xlsx matches the xlsx module of AutoJs6 scripts (requires 3-Tally Sheet 1.0.0 or later and AutoJs6 6.8.1 or later): reading and writing xlsx, xls, csv and tsv sheets, appending rows, converting formats, merging, splitting and removing duplicates, encryption and decryption, opening workbooks to edit cells, styles, merged cells, conditional formats and data validation, streaming writes of large sheets, opening the sheet viewer and the other methods, plus their Async forms, return Promise values that cancel() can stop, and onProgress in the options receives progress; sheet.eachRow calls a callback for each chunk of rows or reads the chunks with for await, and dates are read and written as Date; the new xlsx.control authorization is required and covers reading, writing files and the viewer
* `Feature` host.xlsx sheets have the live index, rows, cols and dimension properties of AutoJs6 scripts, each read returning a Promise of the current value; sheet viewer sessions have the same event members as in AutoJs6 scripts (emit, emitSticky, prependListener, listeners, setMaxListeners and others); in streaming writes, calls that are not awaited still run in script order, and after a send fails or is cancelled with cancel(), only the rows the plugin has not yet accepted are sent again, so no row is written twice
* `Feature` host.xlsx adds the methods of AutoJs6 scripts for filling templates (fill), rendering sheets as images (renderImage, also on opened sheets), adding, reading, updating and removing the charts of a sheet (addChart, charts, updateChart, removeChart) and adding charts while streaming (writer.addChart), plus their Async forms (requires 3-Tally Sheet 1.1.0 or later; with 1.0.x they reject with UNSUPPORTED and an upgrade hint); without an output path, renderImage returns an image like those of host.images, recycled with host.images.recycle; these methods also need only the xlsx.control authorization; with 3-Tally Sheet 1.1.0, ods spreadsheets can also be read and written (except by streaming writes)
* `Feature` host.xlsx XlsxError carries the cause, sheet and ref properties when known, as in AutoJs6 scripts; when renderImage rejects with LIMIT_EXCEEDED for going beyond the limits of one image, the maxScale property gives the largest scale that fits
* `Feature` format option of the host.xlsx.fill method, for choosing the output format (xlsx, xlsm, xls or ods), taking precedence over the extension of the output path
* `Improvement` Fetching and recycling camera analysis frames does not count toward the limit of 1024 host calls per execution, so long analyses are not cut off by it
* `Improvement` Calls that check progress and results during recording and processing do not count toward the limit of 1024 host calls per execution, so long recordings or processing are not cut off by it
* `Improvement` The host.video / host.audio TypeScript declarations (generated from those of the Node.js plugin) follow the 3-Slate Studio options item by item: the options and results of every method and the fields of a compose timeline have exact types, so editors can suggest and check them; forms the plugin does not take (the webp format of frames, height in frame / thumbnail, a dither string in toGif) are gone from the declarations, and flip accepts both; without a size, host.video.record takes a default size that fits the H.264 encoders of the device
* `Improvement` The TypeScript declaration of host.images.getScreenCaptureOptions gains the shared and participants properties (requires AutoJs6 6.8.1 or later), telling whether this execution shares its screen capture session with other scripts, executions or web pages and how many participants the session currently has
* `Improvement` The host.speech TypeScript declarations (generated from those of the Node.js plugin) gain the new options and fields of 3-Macaw Speech 1.7.0 (requires AutoJs6 6.8.1 or later): the timestamps option of recognition, listen and the thenListen of wake with the timed words of the results, the autoYield of wake (yield the microphone while another app records), the autoYield of host.speech.resident.set and the paused / autoYield that get returns, the error code MICROPHONE_BUSY, and the feature names speechTimestamps, speechPause and speechAutoYield; pausing and resuming wake are offered by AutoJs6 scripts only, host.speech has no such members
* `Improvement` In packaged apps built with AutoJs6 6.8.1 or later, host.gallery, host.camera, host.terminal, host.installer, host.plugins.tools and host.yolo are unavailable (these modules are only provided in AutoJs6) and behave as in AutoJs6 scripts: isAvailable returns false, terminal.state returns 'unavailable', installer.status returns {available: false, reason}, installer.authorizer.available and plugins.tools.list / providers return an empty array, and the other methods reject with PACKAGED_APP_UNAVAILABLE, whether or not the corresponding plugin is installed on the device
* `Improvement` In packaged apps built with AutoJs6 6.8.1 or later, host.video / host.audio can only record and host.files.batchRename keeps only its history members (processing and renaming need plugins that are only used in AutoJs6), and they behave as in AutoJs6 scripts: video / audio isAvailable returns false and cancelAll returns 0, batchRename.isAvailable returns false, history returns an empty array, deleteHistory returns false, clearHistory returns 0, undo rejects with UNDO_UNAVAILABLE, and the other methods reject with PACKAGED_APP_UNAVAILABLE, whether or not the corresponding plugin is installed on the device
* `Improvement` Rewrote the instructions shown in Plugin Center in five parts: getting started, main features, using it in scripts, requirements and FAQ
* `Improvement` Links to the AutoJs6 documentation in the Plugin Center instructions, the README and the comments of the TypeScript declarations (host-client.d.mts) now point to GitHub Pages (supermonster003.github.io/AutoJs6-Documentation)

# v0.22.0

###### 2026/11/01

* `Feature` Bun.file and node:fs can read and write shared storage (such as /sdcard): the plugin now declares "All files access", which must be enabled in system settings; when a script reports EACCES / EPERM for shared storage, AutoJs6 shows a prompt with a link to that settings page, at most once per execution, without changing the error itself
* `Feature` The host util, species, s13n, cvt, fmt, jsox, pinyin and global data functions match AutoJs6 scripts
* `Feature` The host colors / Color, files, zip, mime, timing recorder, storages and mediainfo match AutoJs6 scripts; global open, Color, axios, dayjs, pangu, cheerio and i18n
* `Feature` The host app, shell and shizuku modules and ShellProcess match AutoJs6 scripts, returning results as Promise values
* `Feature` The host autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build and extended notifications members match AutoJs6 scripts; host.global.install() installs global system functions and R on globalThis
* `Feature` The host device, sensors and media match AutoJs6 scripts
* `Feature` The host ui, floaty, web, compose, terminal, toast and console match AutoJs6 scripts, with interfaces displayed in AutoJs6; the new terminal.control, floaty.control, floaty.raw and floaty.touch authorizations are required
* `Feature` The host automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector and events key/touch listeners match AutoJs6 scripts; the new accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control and yolo.control authorizations are required
* `Feature` The host colors.theme, gallery (requires 3-Maple Image), files.batchRename (requires Batch Rename), speech.speaker, speech.diarize, speech.detectLanguage and speech.tag; the new theme.control, gallery.control and batchrename.control authorizations are required and disabled by default; independently signed packaged apps cannot call 3-Maple Image or Batch Rename
* `Feature` Flow objects provide await() and sync(timeout), both returning Promise values, used as await chain.sync(); exceeding timeout (milliseconds) rejects with TIMEOUT while the flow continues, as in AutoJs6 scripts
* `Fix` A terminal session waitFor immediately followed by write could miss rapidly echoed output and time out
* `Fix` Calling web.cancelFileChooser() immediately after chooseFiles() could leave the file chooser open
* `Fix` Relative paths in files.open, files.toFile and zip were not resolved against the script directory, preventing files alongside the script from being found
* `Fix` shell.exec could occasionally fail with ERR_STREAM_DESTROYED when a command finished very quickly
* `Fix` WIDTH / HEIGHT and setScreenMetrics scaling did not use the full screen dimensions
* `Improvement` The maximum number of host authorizations per request increased from 64 to 128
* `Improvement` ocr results include a read-only extras object, and option declarations include recognition options such as useOpenCL and mergeLine
* `Improvement` Type declarations for host.speech.models.list include updateAvailable and latestVersionCode to indicate whether an installed model has a newer version (requires 3-Macaw Speech 1.4.0 or later)

# v0.21.0

###### 2026/10/22

* `Feature` ai.agent task controls, events and registered-script context/results for Node.js, Bun and Workers, with explicit authorization for packaged applications

# v0.20.0

###### 2026/10/22

* `Feature` AI text generation, streaming, model catalog and persistent sessions for Node.js, Bun and Workers, with cancellation and per-app consent in 3-Stone AI for packaged apps

# v0.19.0

###### 2026/10/21

* `Feature` Flow within/scope with inherited search roots, compass navigation and typed result projections, plus press/swipe/gesture/gestures overloads for Node.js, Bun and Workers

# v0.18.0

###### 2026/10/21

* `Feature` Flow advanced clicks, scrolling, text entry, list collection and real event waits for Node.js, Bun and Workers, with subscription readiness, snapshot validation and cancellation
* `Fix` Bun UI event waits blocking other host calls and causing asynchronous Flow verification to time out

# v0.17.0

###### 2026/10/21

* `Feature` Flow asynchronous chains and condition/stability waits for Node.js, Bun and Workers, with branch cancellation, step retries and host UI snapshots

# v0.16.0

###### 2026/10/21

* `Feature` Bun mail.control: Mail account connections, message operations, attachments and mailbox watches, with cancellation and Worker cleanup
* `Fix` Missing tts.control, speech.control and epub.control values in the Bun capability type

# v0.15.0

###### 2026/10/21

* `Feature` Bun: EPUB book reading, resource export, search and reader sessions with events

# v0.14.0

###### 2026/10/20

* `Feature` Speech recognition and model management APIs for Node.js, Bun and Workers, with WAV/PCM, dictation and wake sessions, model installation/import, synthesis and cancellation cleanup

# v0.13.0

###### 2026/10/20

* `Feature` Text-to-speech APIs for Node.js, Bun and Workers, with engine and voice queries, speech, silence, audio file synthesis and task events

# v0.12.0

###### 2026/10/20

* `Feature` Java callbacks, generated subclasses and JAR/DEX loading for Node.js, Bun and Workers, with Promise results, superclass calls and execution cleanup

# v0.11.0

###### 2026/10/20

* `Feature` Java/Android object interop for Node.js, Bun and Workers, including public constructors and members, arrays, exact long values, explicit overloads and application Context handles

# v0.10.0

###### 2026/10/19

* `Feature` Android object helpers for Node.js, Bun and Workers, including Paint, ColorStateList, theme colors and FileProvider URIs
* `Feature` Persistent calendar and IntentTask APIs for Node.js and Bun, with daily, weekly, monthly, yearly, one-shot, countdown and broadcast tasks

# v0.9.0

###### 2026/10/19

* `Feature` Device controls and dialogs for Bun and Node.js Workers, including brightness, volume and independent window cleanup

# v0.8.0

###### 2026/10/19

* `Feature` Host event observers and notifications for Bun and Node.js Workers, with independent subscription and notification cleanup

# v0.7.0

###### 2026/10/19

* `Feature` Host Shell streaming, Shizuku authorization and process cleanup for Bun, Node.js and Workers

# v0.6.0

###### 2026/10/19

* `Feature` Sensor sampling and subscriptions for Bun and Node.js Workers with cancellation and automatic listener cleanup

# v0.5.0

###### 2026/10/19

* `Feature` Host database/sqlite APIs for Bun and Node.js Workers with parameterized queries, transactions and persistence

# v0.4.0

###### 2026/10/19

* `Feature` Bun file and persistent storage APIs with separate host-file grants and shared Node.js storage

# v0.3.0

###### 2026/10/19

* `Feature` Bun accessibility, app operations and clipboard APIs aligned with the Node.js interfaces, with independent grants and packaged-app support

# v0.2.14

###### 2026/10/18

* `Feature` WebView screen sharing adapter, foreground-service audio capture and native background camera recording in Node.js/Bun, including Node Workers

# v0.2.13

###### 2026/10/18

* `Feature` WebView getUserMedia/MediaRecorder streaming audio and video, awaited page Promises, explicit Android media permission requests and Worker lifecycle support

# v0.2.12

###### 2026/10/18

* `Feature` Bun: WebView video capture and foreground AAC/M4A audio recording, with media options, configurable chooser deadlines and temporary-file cleanup

# v0.2.11

###### 2026/10/18

* `Feature` Bun: WebView full-size camera capture, save and directory selection, document byte reads, and streamed blob/data downloads with selected output locations
* `Feature` Bun project timeoutMs configuration for interactive camera and file workflows, including packaged applications

# v0.2.10

###### 2026/10/18

* `Feature` Bun: WebView HTTP(S) downloads, system file selection and asynchronous WebViewClient/WebChromeClient callbacks with native navigation and resource rules

# v0.2.9

###### 2026/10/18

* `Feature` Bun: WebView page loading and JavaScript results, Drawer panels, Toolbar navigation and menus, and ViewPager pages with asynchronous native events

# v0.2.8

###### 2026/10/18

* `Feature` Bun support common XML form and layout widgets and asynchronous native View property access, including ordered assignments, error recovery

# v0.2.7

###### 2026/10/18

* `Feature` Bun support execution-owned View handles, asynchronous AndroidView factories and XML Compose container attachments, with packaged application support
* `Feature` Bun Runtime supports independently signed Bun projects with explicit host capabilities and a matching Runtime Kit for Compose interoperability

# v0.2.6

###### 2026/10/18

* `Feature` Explicit host API client with Pinyin/Pinyin4j, live coordinate conversion and console controls, TypeScript declarations and per-capability authorization (requires a matching AutoJs6 host)
* `Feature` OpenCC conversions and common image APIs through the host client, including pixel reads, encoding, transforms, color searches and execution-owned image handles; host image file access has a separate opt-in grant
* `Feature` Bun supports screen capture with a separate opt-in grant, Android consent, timeout/cancellation cleanup and repeated authorization
* `Feature` Bun screenRecorder writes H.264 MP4 with optional microphone, app-playback or mixed AAC audio and screenshots during recording, with independent audio grants and cancellation cleanup
* `Feature` Bun images supports advanced filters, color conversion, multi-color searches, circles, similarity metrics and URL loading
* `Feature` Bun images supports SIFT/ORB extraction and matching with scene coordinates, ObjectFrame geometry and execution-owned Mat/feature handles
* `Feature` Bun images supports PNG quantization and compression with quality/memory metrics, binary results and descriptor-backed file output
* `Feature` Bun UI and Compose support native layouts, data components, reactive state and window events, with independent grants and automatic window cleanup
* `Fix` Coordinate client calls with an explicit undefined first argument being mistaken for dimension queries or zero-valued coordinates
* `Improvement` Plugin Center icons use the sizes, positions, light and dark artwork, and circular backgrounds adjusted in Icon Studio, retaining reproducible sources and parameters
* `Improvement` Android App info icons share Icon Studio artwork and light/dark backgrounds while preserving transparent Plugin Center artwork and existing launcher choices

# v0.2.5

###### 2026/09/20

* `Hint` The official plugin still requires Android 13 (API 33) or later
* `Fix` SDK XML v4 parsing warnings with AGP 9.1 and APK native alignment checks incorrectly triggered by JVM unit-test assembly tasks, using shared build plugins 1.8.3
* `Improvement` Archive the published v0.2.4 APK/source asset verification and the signed final-APK acceptance in four environments on the final release bytes: in-place upgrades from the published v0.2.3 on Sony API 33 arm64 and Xiaomi API 35 universal, fresh installs on Redmi API 33 arm64 and an x86_64 API 33 AVD, each passing 11/11 groups before and after force-stop (the eleventh group is the dynamic capability bridge with an in-process broker); no 16 KiB device was available and the runtime payloads are unchanged since v0.2.2; the released tag is not rewritten and Android/16 KB compatibility is not expanded

# v0.2.4

###### 2026/09/16

* `Feature` M7 second part: the runtime capability bridge for dynamic calls and the first two dynamic capabilities `ui.toast` / `device.info`. When the host puts `hostCapabilityBridgeVersion = 1`, `hostCapabilityBroker` (an IBinder) and `hostCapabilities` (the granted capability IDs) into the runScript request, the plugin opens a per-run unix socket in its private cache directory (environment variable `AUTOJS6_HOST_BRIDGE_SOCKET`); scripts send `GET /v1/info` and `POST /v1/<capability ID>` through `fetch(url, { unix })` (JSON requests up to 64 KiB, results up to 256 KiB, at most 1024 calls per run, 4 in flight, 10 s per call), and the plugin relays them over the oneway AIDL `IBunHostCapabilityBroker`, accepting callbacks only from the host UID for this execution. Bridge-level error codes (INVALID_REQUEST 400, NOT_GRANTED 403, UNKNOWN_CAPABILITY 404, PAYLOAD_TOO_LARGE 413, TOO_MANY_REQUESTS/QUOTA_EXCEEDED 429, HOST_UNAVAILABLE 503, TIMEOUT 504, INTERNAL 500) appear only in the JSON replies; the runScript terminal error codes are unchanged and the terminal Bundle gains `hostBridgeDelivered` and `hostCalls`; the socket and every pending call are closed when the run ends. Capability key `SUPPORTS_HOST_CAPABILITY_BRIDGE`, shared contract AAR now 22437 bytes; hosts that offer no bridge see no change
* `Improvement` Android 17 local network authorization moves to plugin-center enablement and plugin settings, with no launcher permission page; missing permission keeps the plugin disabled and automatic startup silent
* `Improvement` Archive the published v0.2.3 APK/source asset verification and the signed final-APK acceptance in five environments on the final release bytes: in-place upgrades from the published v0.2.2 on Sony API 33 arm64 and Xiaomi API 35 universal, fresh installs on Redmi API 33 arm64, an x86_64 API 33 AVD and a Samsung SM-A566B API 36 native arm64 16 KiB device, each passing 10/10 groups before and after force-stop (the tenth group is the host info snapshot); the released tag is not rewritten and Android/16 KB compatibility is not expanded
* `Improvement` Target Android 17 (SDK 37) with separate local network permission controls and recovery guidance

# v0.2.3

###### 2026/09/16

* `Feature` First M7 host capability: a read-only host info snapshot. When the host sends `hostInfoVersion = 1` and `hostInfo` (package name, optional versionDate and languageTag) in the runScript request, the plugin checks that the package belongs to the Binder caller UID, resolves the host version itself through PackageManager, writes the host/plugin/execution facts as a JSON document of at most 16 KiB to `autojs6/host-info.json` inside the run directory (outside `project`, deleted with the run) and points the script at it through the `AUTOJS6_HOST_INFO_FILE` environment variable; the terminal Bundle gains `hostInfoDelivered`. Capability `SUPPORTS_HOST_INFO`; the `AUTOJS6_` environment prefix is reserved for the plugin (a host request carrying it is rejected with INVALID_REQUEST), and a spoofed package or unknown version is rejected before Bun starts. The shared contract AAR grows to 14073 bytes; hosts that do not offer the snapshot behave exactly as before
* `Improvement` Archive the published v0.2.2 APK/source asset verification and the signed final-APK acceptance in four environments: in-place upgrades from the published v0.2.0 on Sony API 33 arm64 and Xiaomi API 35 universal, fresh installs on Redmi API 33 arm64 and an x86_64 API 33 AVD, each passing 9/9 groups before and after force-stop; the released tag is not rewritten and Android/16 KB compatibility is not expanded
* `Improvement` Verify the real host-to-plugin project round trip with an AutoJs6 host built locally from its master (7c31269cc) against the published v0.2.2 x86_64 plugin on an API 33 AVD: a project.json project with relative and JSON imports, a package.json TypeScript project, and a bare-file control that still fails closed; the host release itself is still pending
* `Improvement` Supplement the v0.2.2 release evidence with signed final-APK acceptance on native arm64 16 KiB hardware: the published arm64-v8a APK was freshly installed on Samsung SM-A566B (API 36, Remote Test Lab), passed 9/9 groups before and after force-stop with the installed bytes bound to the release asset, and was uninstalled afterwards; the record now covers five environments
* `Improvement` Repeat the real host-to-plugin project round trip on two native ARM64 devices with the same locally built AutoJs6 host (master 7c31269cc) and the published v0.2.2 arm64-v8a plugin: Samsung SM-A566B (API 36, 16 KiB pages) and Redmi 22120RN86C (API 33) each ran the project.json project twice, the package.json TypeScript project once and the bare-file control, all with the expected outcome; the host release remains the user's decision
* `Improvement` Run the instrumentation suite with the two new tests (snapshot delivered and verified only when offered, host globals fail with ReferenceError) on Redmi 22120RN86C (API 33) and Samsung SM-A566B (API 36, 16 KiB pages), OK (17 tests) each, and complete a host-to-plugin snapshot round trip on both devices with a locally built AutoJs6 host (master d9b4033bd plus attachHostInfo) and the local 0.2.3 release plugin: single-source and project.json launches read the verified host/plugin/execution facts, the script sees no snapshot after the host grant is revoked and receives it again once restored, and the host was restored to the user's original APK; recorded in docs/compatibility/2026-09-16-m7-host-info-snapshot

# v0.2.2

###### 2026/09/15

* `Feature` Add multi-file project execution through workspace archives (M6): the shared contract gains the workspaceArchiveVersion, workspaceEntryPoint, workspaceMaxEntries and workspaceMaxBytes request keys plus the SUPPORTS_WORKSPACE_ARCHIVE capability, and runScript expands a bounded ZIP snapshot atomically into the private per-run workspace before running the entry file with the project as its working directory. Rules: relative paths only, rejection of traversal, absolute, backslash, colon and control-character paths, case- and Unicode-form-insensitive duplicate detection, file/directory conflict checks, at most 16384 entries, 64 MiB uncompressed and 16 MiB per file, entry point validation and cancellation cleanup; only regular files and directories are created, and hosts without the key keep the unchanged single-source path. Requires a host that packs the project directory; the AutoJs6 engine change is prepared alongside and not yet released
* `Fix` Read project source archive members through a relative archive name so the Release verifier's exact supervisor-source check also works with GNU tar on Windows; CI and published assets are unchanged
* `Fix` Fix experimental watch reload leaking descriptors when close_range fails: mark actual descriptors CLOEXEC before exec with the existing bounded raw-syscall fallback, and stop on incomplete setup. Preserve stdio, explicit IPC and the existing signal lifecycle. Complete-source GCC/Clang controls cover real exec, high descriptors, lowered hard limits and injected failures; new native builds and unchanged Android suites are recorded separately. Historical failures, official payloads and distribution boundaries remain unchanged
* `Fix` Fix historical experimental JSC candidate verification after Bun source updates: bind the complete immutable build archive while keeping strict current-input checks for new builds
* `Fix` Fix experimental Android epoll waits delivering caller-blocked pending signals early: keep the caller mask and enforce the existing exclusion of optional epoll_pwait2. GCC/Clang regressions compile the complete original and repaired wait function; fresh native builds and unchanged device suites are recorded separately, while the eleven-patch failure archives and official support boundaries remain intact. The unchanged suites pass twice in five native 4 KiB environments: 330/330 application probes and 80/80 Binder tests. Two API 28 ART startup failures remain separately archived; the third identical-APK attempt passes both rounds. The new-source Samsung ARM64 device gates are complete for these fixed suites; the JSC rebase is recorded separately
* `Fix` Historical eleven-patch result: Fix experimental Android spawn delivering a pending SIGSYS too early: preserve the caller mask in the parent, enable setup handling only in the child, and use the existing child cgroup join when the caller blocks SIGSYS. GCC and Clang host regressions cover the complete production function and original failure controls; new-source build and device evidence remain separate from historical acceptance and official support. Device follow-up preserves the signal immediately after spawn but still delivers it during asynchronous waiting; independent read-only epoll register/mask evidence identifies the next blocker, and the full 33-probe gate remains failed
* `Fix` Recover from temporary runtime readiness failures with one on-demand retry after a 30-second cooldown, share concurrent probes, and bound each probe output stream to 4 KiB. Add API, ABI, phase, runtime identity, exit and retry diagnostics while preserving localized summaries; label inferred signals explicitly and keep native payloads and support limits unchanged
* `Fix` Fix experimental Android pidfd probing when asynchronous spawn starts with SIGSYS blocked, preserving the caller mask and pending signals through the existing waiter fallback. The ten-patch runtime passes the unchanged 31-probe suite (310/310) and full eight-test Binder suite (80/80) in five native 4 KiB environments. Record recovered build completion without inventing missing original exit codes, and preserve the initial ART startup failure separately. JSC rebase and Release gates remain open; official payloads are unchanged
* `Fix` Fix the experimental native x86_64 16 KiB JavaScriptCore startup abort by rebuilding pinned WebKit with explicit large-page, JIT and allocator settings and relinking Bun; all eight Binder tests pass twice on both 4 KiB and 16 KiB AVDs (32/32). Official payloads and their 4 KiB guard remain unchanged; Release acceptance is separate
* `Improvement` Add four fixed offline TLS/IPv6 modes through the production Binder service: TLS 1.2/1.3, certificate and hostname rejection, verified HTTPS, and IPv6 TCP/UDP/HTTP. Bind public test certificates, exact sources, APKs and both package UIDs; preserve original suite counts and release boundaries
* `Improvement` Add four fixed offline API modes through the production Binder service: files and directory watching, instance-local DNS, binary TCP half-close, and HTTP redirect/stream/abort. Bind exact source, APKs and both package UIDs; preserve failures and keep original suite counts and release boundaries unchanged
* `Improvement` Add a separate diagnostic that preserves the original seven-mode pressure order, DFG early stop and assertions. Record bounded per-profile data before rethrowing failures, verify exact source and both package UIDs, and keep historical results and compatibility counts unchanged
* `Improvement` Add a separate bounded full-trace and inliner diagnostic with fixed PC-map controls. Preserve the original hot workload and gate, verify finalized extra-profiler options, retain the first complete stack per class with explicit byte-limit omissions, and independently check caller identity and compiler decisions without adding compatibility acceptance
* `Improvement` Add a bounded PC-mapping comparison for JSC sampling: reuse the exact four-phase workload, read back finalized options, retain compiler inline decisions and actual execution tiers, and preserve exit 1. Reverse pair order in the second round; keep original fixtures, limits, native bytes and support claims unchanged
* `Improvement` Add fixed four-phase JSC profiler restart and data-clear diagnostics, plus an explicitly controlled target-absent exit-1 case. Retain phase witnesses, timestamps and raw UID cleanup evidence without changing the original pressure or sampling fixtures or claiming historical failure reproduction
* `Improvement` Add an independent bounded DFG sampling diagnostic with per-capture timing, calls, frame distributions and optimization counters. Preserve low-sample exit outcomes and exact source/APK/UID evidence without changing the original pressure fixture, budgets, runtime payloads or compatibility counts
* `Improvement` Add a contributor guide for reclaiming build-cache and retired-emulator disk space while retaining runtime provenance, test artifacts and failure records
* `Improvement` Lock the thirteen-patch large-page JSC candidate separately: two fresh clean Bun builds retain actual exit 0, identical complete outputs and 21 unchanged build inputs. Reuse the original independent JSC libraries and ICU; bind new APKs and the original Binder/seven-mode pressure regressions separately without transferring historical acceptance or expanding release scope
* `Improvement` Add bounded read-only SIGABRT snapshots to fixed watch/reload diagnostics while preserving signal delivery and budgets. Sixteen plain/traced observations on native ARM64 API 28/31 complete 32 reloads and capture 24 ordinary SIGSYS deliveries; packages and UIDs are cleaned up. The unreproduced original API 28 abort remains unresolved and adds no compatibility passes
* `Improvement` Add fixed native/TRAP watch-reload regression without changing the twelve-patch runtime or original 33 probes. Four native ARM 64 / 4 KiB devices pass the original probes 264/264 but fail 14/16 new modes, exposing 28 inherited-FD leaks across 32 reloads. The Sony 5.15 native control passes and forced TRAP fails. Preserve three source-bound APK batches and early validator corrections, verify package/UID cleanup, and keep native repair, broader compatibility and Release gates open
* `Improvement` Complete twelve-patch Samsung API 32 regression on SM-F936U / native ARM64 / 4 KiB: unchanged probes pass 66/66 and the complete Binder suite passes 16/16 across two rounds. Reuse all three APKs from the API 36 batch; 40 pending-signal checkpoints and 12 child observations pass. Remove all test packages, verify three empty UIDs and close the private ADB server without operating AVDs. Both Samsung device gates for these fixed suites are complete; seven baseline environments total 462/462 probes and 112/112 Binder. Broader runtime, pressure and Release gates remain open
* `Improvement` Validate the unchanged twelve-patch runtime on Samsung SM-A566B / API 36 / native ARM64 / hardware 16 KiB: two rounds pass all 33 probes (66/66) and the complete Binder suite (16/16). Four pending-signal modes preserve 40 checkpoints and 12 child observations before one delivery per caller. Reuse exact APKs without rebuilding native code, verify all three UIDs after uninstall and close the private ADB server without operating AVDs. Six baseline environments now total 396/396 probes and 96/96 Binder; ARM64 API 32, broader runtime and Release gates remain open
* `Improvement` Verify the twelve-patch large-page JSC candidate on native x86_64 API 36 at both 4 KiB and 16 KiB userspace pages: unchanged Binder tests pass 32/32 and fixed pressure modes pass 28/28 with one APK pair bound to 83 inputs. Preserve the initial low-memory service death separately; the full identical-APK retry passes without changed settings or budgets. Check both package UIDs after cleanup and keep x86 page emulation, Samsung baseline and Release gates distinct
* `Improvement` Bind a separate twelve-patch large-page JSC candidate to two matching fresh Bun builds with retained actual driver exits and 21 unchanged build inputs. Reuse the exact original independent JSC libraries and ICU, preserve historical candidates, and route isolated Binder tooling through the new source-bound lock. The original pressure fixture, validator and budgets are unchanged; device and Release acceptance remain separate
* `Improvement` Add fixed pending-SIGSYS spawn probes and independent signal tracing. Native ARM64 API 28/31 each fail both new modes twice while all original 31 cases pass; eight traces confirm early SI_TKILL delivery. Archive failures, source/APK bindings and cleanup without changing native payloads or claiming broader compatibility
* `Improvement` Localize runtime error summaries in all ten languages, preserve stable error codes and bounded technical details, and generate activation, Android requirement, timeout and output-limit help directly from the same Android resources. Render cached page-size refusals in the current plugin language and preserve complete Unicode characters when truncating diagnostics
* `Improvement` Add a generated compatibility evidence matrix with a complete source index, archive hashes and CI drift checks; preserve per-runtime, per-device and per-suite results, including failures and preliminary diagnostics, without adding new device acceptance or broadening official support
* `Improvement` Verify the new ten-patch large-page x86 candidate on API 36 at 4 KiB and 16 KiB userspace pages: unchanged Binder tests pass 32/32 and fixed pressure modes pass 28/28 using one APK pair bound to 77 inputs. Archive exact bytes, raw results and cleanup separately from historical evidence; the x86 16 KiB ABI remains emulated over 4 KiB kernel pages, with no Release or performance claim
* `Improvement` Bind a separate ten-patch large-page JSC candidate, requiring two matching clean Bun builds with retained real driver exits and exact reused JSC inputs. Route isolated Binder tooling through the new source-bound lock while preserving historical and official payloads; device and Release acceptance remain separate
* `Improvement` Add a Chinese troubleshooting guide with a minimal script, symptom/cause/action checks and bounded issue-report guidance; link it from all ten README languages without changing runtime capabilities
* `Improvement` Complete Samsung regression of the unchanged ten-patch runtime: native ARM64 API 32 / 4 KiB and API 36 / 16 KiB each pass two 31-probe rounds (62/62) and two complete eight-test Binder rounds (16/16), using identical APKs across both devices. Seven native environments now total 434/434 probes and 112/112 Binder. Bind exact source, APK and cleanup evidence without rebuilding native code or operating AVDs; JSC rebase, broader runtime and Release gates remain open
* `Improvement` Add a separate test-only SIGSYS observer: four native ARM64 API 28 failures directly identify pidfd_open, with matching untraced failures and passing API 31 controls. Bind raw evidence, preserve the preliminary harness failure, and verify signal forwarding, tamper rejection and cleanup; this diagnosis is not new-runtime, Binder or Release acceptance
* `Improvement` Add two fixed blocked-SIGSYS asynchronous spawn probes without changing the original 29 definitions or native bytes: four native 4 KiB environments pass 248/248, but Sony API 28 fails both new modes twice with exit 159 (58/62 overall). Preserve all four failures in a separate strict archive, keep the compatibility gate open, and clean up test packages, UID processes and the owned AVD; no new Binder, 16 KiB or Release acceptance
* `Improvement` Complete native ARM64 16 KiB coverage of the four hard-FD-limit modes on Samsung SM-A566B / API 36: the identical APK and unchanged 29-probe suite pass twice (58/58), including eight hard-limit cases with native close_range success and forced-TRAP fallback. Verify zero UID processes after uninstall without operating AVDs; seven environments now total 406/406. No native rebuild, Binder rerun or Release acceptance
* `Improvement` Validate Samsung Galaxy Z Fold4 SM-F936U as actual API 32 / Android 12L, native ARM64 with 4 KiB pages: two rounds pass the existing Binder suite (16/16) and unchanged 29 application probes (58/58), including all eight hard-limit cases. Bind exact APK/source/raw evidence, remove all three test packages and verify zero UID processes without operating any AVD. Native bytes stay unchanged; new hard-limit modes on native ARM64 16 KiB, the broader matrix and Release acceptance remain open
* `Improvement` Add four fixed Android hard-FD-limit probes while preserving the original 25 definitions and runtime bytes: two 29/29 rounds in five native 4 KiB environments (290/290), including 40 hard-limit cases. Verify startup CLOEXEC and both spawn APIs after lowering soft/hard limits to 128, with unchanged application/supervisor limits. Bind raw evidence and clean up test packages and the owned AVD; FD 70000, new native 16 KiB coverage and Release gates remain open
* `Improvement` Add separate bounded JSC pressure acceptance on API 36 x86_64: seven offline modes pass twice with both 4 KiB and emulated 16 KiB userspace pages (28/28), with actual LLInt/Baseline/DFG/FTL samples, GC, Wasm and 64 normal worker exits. The identical APKs also pass the unchanged Binder suite (32/32). Record 4 KiB kernel mappings separately, preserve preliminary harness outcomes and clean up owned devices; native bytes, stable support and Release gates remain unchanged
* `Improvement` Complete native x86_64 / 4 KiB validation on API 29 and 32: two rounds each add 32/32 Binder and 100/100 unchanged application probes, completing API 28-32 x86 Binder coverage. Add fail-closed raw-report/source/cleanup archiving; preserve historical evidence, keep ARM64 API 32 and Release gates open, and close only the two AVDs started for this run
* `Improvement` Add an opt-in, separately packaged test-only plugin that reuses the production service and complete eight-test Binder suite with the locked nine-patch Bun: two rounds pass in nine native environments (144/144), including ARM64 16 KiB; retain exact APK/source bindings and cleanup evidence without broadening stable support
* `Improvement` Add a fixed offline CLI probe for internal lchmod/fchmodat2 without changing runtime bytes or the original 24 probes: all 25 pass twice in six native environments (300/300), including ARM64 16 KiB. Verify mode changes, repeated links, no-follow, ignored EIO and SIGSYS reachability with bounded thread cleanup; preserve early harness failures, remove test packages and close the owned AVD. Full experimental Binder and Release gates remain open
* `Improvement` Validate the nine-patch experimental Bun on Samsung native ARM64 / API 36 / 16 KiB with the identical APK and unchanged 24-probe suite: 48/48 across two rounds, all 48 path assertions pass and 12 escape requests reject the sentinel; uninstall the test package with zero UID processes and no AVD launches or shutdowns. Full experimental Binder, Release and x86_64 16 KiB gates remain open
* `Improvement` Build verification of 16 KB page alignment for 64-bit native libraries, including manifest contract checks and JSON reports
* `Dependency` Align the online platform-versions plugin with the repository-pinned 1.8.0; leave the native-alignment plugin unchanged
* `Dependency` Raise compileSdk to 37 so the plugin can consume the shared bun-runtime-api AAR from AutoJs6 host build 5280, whose AAR metadata requires compile SDK 37; minSdk 33 and targetSdk 36 are unchanged

# v0.2.1

###### 2026/09/10

* `Hint` Development snapshot, not yet published; the official plugin still requires Android 13 (API 33) or later
* `Fix` Preserve experimental static-directory serving without openat2 using a locked MIT descriptor-relative fallback: pin path components, resolve root-contained links, reject outside-root and magic links, and bound traversal, errors and FD ownership; ordinary Bun.file/node:fs access, official runtime bytes and the Android 13 minimum are unchanged
* `Fix` Fix the experimental Linux spawn FD fallback with a locked MIT patch: enumerate actual descriptors using fixed-stack raw syscalls, handle descriptors above lowered soft/hard limits and the old 65536 ceiling, and fail before exec on incomplete isolation; add vfork/exec, error, symbol and old-implementation regression controls without changing the official Bun payload or Android 13 minimum
* `Fix` Fix the experimental Bun startup CLOEXEC fallback with a locked MIT patch: enumerate open descriptors without an fd-number ceiling, preserve fds 0-3, and exit on incomplete marking; add native error/boundary tests and separate build-input verification from runtime acceptance, without changing the official runtime or Android 13 minimum
* `Fix` Fix timeout, cancellation and output-limit cleanup in the official plugin with a locked read-only supervisor: escalate ignored SIGTERM to SIGKILL, wait for the direct Bun child to exit, and preserve output for draining; Bun 1.4.0 and the Android 13 minimum are unchanged
* `Fix` Fix the isolated patched Bun probe's termination by compiling the shared SupervisedProcess wrapper and packaging the locked supervisor; bind source/toolchain/helper bytes in schema-2 receipts and keep output readers open until termination
* `Improvement` Validate the directory fallback with two byte-identical clean builds per ABI and unchanged 24-probe assertions twice in five native 4 KiB environments (240/240): all 60 previously failing escape assertions now reject the sentinel while normal serving works. Native GCC/Clang and GCC ASan/UBSan tests pass; test packages and the owned AVD are cleaned up. Preserve old failures; new native ARM64 16 KiB, full Binder and Release gates remain open
* `Improvement` Previous failure baseline (a260ef308): Add a 24th probe for openat2 directory confinement without changing the experimental runtime: five native 4 KiB environments score 23/24 twice. The original 230 observations pass, but 10 new failures record 60 synthetic sentinel reads outside the configured root through relative, absolute and magic symlinks. Archive the failed gate without relaxing assertions; no crash, hang or leftover test-UID process is observed, and the owned AVD is closed. A native fix is still pending
* `Improvement` Correct the fchmodat2 source audit: uppercase SYS_FCHMODAT2 is used by internal sys::lchmod, while both public Android node:fs lchmod exports are absent in all 10 rounds. No internal package-bin fallback or dependency installation was executed; preserve the historical report and keep distribution blocked
* `Improvement` Extend the unchanged experimental runtime to a 23-probe syscall suite: five native 4 KiB environments pass twice (230/230), including 60 raw TRAP-to-ENOSYS observations and 16 EIO-controlled copy/wait fallbacks; explicitly exclude four API 28 kernel/policy-gated cases from semantic reachability, preserve all original assertions and historical evidence, and clean up test packages and the owned AVD. Full syscall/Binder and new native 16 KiB gates remain open
* `Improvement` Validate the spawn fix in six native environments: the unchanged 20-probe suite passes twice on arm64 API 28/31/33/35 and x86_64 API 33 (4 KiB), plus Samsung arm64 API 36 (16 KiB), totaling 240/240; both ABIs reproduce in two clean builds, all 36 forcible lifecycle cases pass, and test packages and the owned AVD are cleaned up. Preserve old failures; full experimental Binder and Release gates remain open
* `Improvement` Validate native ARM64 16 KiB execution on Samsung Remote Test Lab SM-A566B (API 36): the v0.2.1 development arm64-only APK with official Bun and the locked supervisor passes all 8 Binder tests twice, including process restart, installed hashes and 10 forced lifecycle cases; archive exact source/APK/log bindings, uninstall test packages and retain the separate Release and x86_64 gates
* `Improvement` Previous failure baseline (c240d6c68): Record the unchanged experimental runtime on the same native ARM64 16 KiB device at 19/20 twice: native close_range, startup marking and lifecycle checks pass, while the known forced-TRAP lowered-RLIMIT_NOFILE spawn leak remains; preserve both failures without claiming full experimental Binder or runtime acceptance
* `Improvement` Previous failure baseline (c240d6c68): Expand the experimental suite to 20 probes with lowered RLIMIT_NOFILE controls: four native arm64 devices (API 28/31/33/35) score 18/20 twice and an API 33 native x86_64 AVD scores 19/20 twice, all on 4 KiB pages. The original 180 observations still pass; 18 new failures expose fd 256 inherited by both spawn APIs after the soft limit falls to 128. Archive failures and restored limits/cleanup without changing runtime bytes or claiming the defect is fixed
* `Improvement` Document ARM64 16 KiB test options for x64 Windows: VMware and WSL alone cannot provide a native ARM64 Android guest; distinguish full-system software emulation and propose Samsung remote 16 KiB devices with RDB/ADB, subject to actual availability and permissions, without claiming new device acceptance
* `Improvement` Previous 18-probe baseline: Add five FD/SIGSYS probes and validate the startup fix: four native arm64 devices (API 28/31/33/35) and an API 33 native x86_64 AVD pass 18/18 twice, totaling 180/180; both ABIs reproduce identically in two clean builds. Preserve the previous 17/18 failure reports, keep official runtime bytes and the Android 13 minimum unchanged, and leave full experimental Binder and native 16 KB validation open
* `Improvement` Bind the supervisor source, fixed NDK build instructions and per-ABI helper hashes in corresponding-source manifest schema 2, with exact archive-member checks and legacy v0.2.0 assets left unchanged
* `Improvement` Add an isolated test-only APK builder and explicit-device runner for the reproducible patched Bun runtime, with exact source/APK/runtime checks, temporary test signing and bounded machine-readable reports
* `Improvement` Pass all 13 application-process probes twice on native arm64 devices with API 28, 31, 33 and 35: 24 SIGTERM-ignoring timeout, output-limit and readiness-triggered cancellation cases confirm child/parent exit and workspace cleanup; preserve the original 10/12 failure report without claiming full experimental Binder or broader Android support
* `Improvement` Archive the published v0.2.0 APK/source asset verification and signed-device acceptance evidence, without rewriting the released tag or expanding Android/16 KB compatibility
* `Dependency` Upgrade the online autojs6-platform-versions build plugin from 1.7.3 to 1.7.4 and synchronize the repository's version requirement

# v0.2.0

###### 2026/09/08

* `Hint` This release lowers the minimum system requirement from Android 14 to Android 13 (API 33); Android 9 through 12L (API 28 through 32) remains unsupported until a patched Bun runtime passes portability validation
* `Fix` Harden Release asset verification by checking the WebKit archive directly against its locked size and SHA-256, and accepting the certificate output formats of supported apksigner versions
* `Fix` Identify the installed runtime ABI from the locked payload SHA-256 instead of ABI-table iteration, and make prewarming execute a minimal JavaScript smoke test so an unusable runtime is rejected before user scripts start
* `Fix` Reject the known-incompatible official x86_64 runtime before process launch when Android uses pages larger than 4 KiB after isolating the failure to pinned JavaScriptCore's 4 KiB page-size ceiling, replacing a deterministic Bun abort with a bounded diagnostic
* `Improvement` Lower the minimum system requirement: keep the pinned official Bun 1.4.0 Android payload and relax the support floor from Android 14 (API 34) to Android 13 (API 33) to cover more devices
* `Improvement` Identify the root cause of failures on older Android versions: starting with Android 13 the system seccomp allows the raw `close_range` syscall that Bun invokes, while a real-device failure on API 31 proves that API 28 through 32 require patching Bun itself and cannot be fixed by manifest changes alone
* `Improvement` Lay the groundwork for future Android 9+ support: establish a precisely replayable Bun source patch plan (6 patches) and lock the build inputs (pinned NDK and container, 22 active Android release dependencies); this establishes a separate experimental line and does not alter the official runtime shipped in current packages
* `Improvement` Strengthen package quality checks: every Debug and Release APK verifies 16 KB ZIP alignment, exact ABI contents, and the size and SHA-256 of the pinned Bun payload, with installed payload bytes cross-checked on an Android 13 test device
* `Improvement` Harden the supply chain: lock the exact bytes of 19 Bun source archives and 17 toolchain downloads, inventory 181 Cargo and 172 Bun registry integrity entries, and add an overwrite-refusing materializer plus a dual-ABI build preflight guarded by the `buildReady` gate
* `Improvement` Expand the copy-and-run sample library with annotated network fetch, private-workspace file I/O, stdout/stderr streaming, and richer TypeScript examples; add a documentation gate that enforces the first-line `"bun";` directive and the single-source, no-install boundaries
* `Improvement` Validate 16 KB execution on an Android 16 (API 36) AVD with PAGE_SIZE=16384 enforced: the `arm64-v8a` single-ABI APK passes all 5 Binder instrumentation tests through `libndk_translation`, while the native `x86_64` payload aborts with exit code 134 even for a minimal script; general 16 KB support therefore remains unclaimed
* `Improvement` Close the Cargo portion of the experimental Android 9+ build supply chain: lock and materialize all 181 crates.io archives (26,354,160 bytes), generate a checksum-verified directory source, and prove pinned Cargo can load the full Bun workspace with `--locked --offline` and an empty `CARGO_HOME`; this result covers Cargo inputs only and does not by itself close the other build inputs
* `Improvement` Close the Bun-registry portion of that supply chain: resolve 172 lock references to 125 unique Linux x64 npm archives (31,498,870 bytes), rebuild a minimal cache from the locked tarballs, and pass all three frozen installs in the locked Ubuntu container with networking disabled and the cache read-only; `esbuild@0.21.5` is the only trusted postinstall dependency
* `Improvement` Complete the reproducible patched-runtime build gate without shipping it: lock 155 host `.deb` archives (422,223,096 bytes) into a repeatable OCI image, expand the Cargo closure to 206 unique archives, run two clean networkless builds of both 64-bit ABIs with byte-identical results, and lock pure-Node ELF audits; direct API 28 and 31 shell probes pass, while APK and application-process gates remain open
* `Improvement` Implement verifiable corresponding-source Release assets: keep sources separate from APKs in the same Release; package exact Bun/WebKit/JSC, 19 native, 206 Cargo, and 125 npm source archives plus patches, build/relink instructions, and a public license notice; split large assets at 1.9 GB, bind APK/runtime/source bytes with a machine-readable manifest and SHA256SUMS, and publish the draft only after GitHub SHA-256 digests match; this records automated technical verification, not legal approval
* `Dependency` Add the Kotlin Parcelize runtime so that R8 in Release builds keeps the shared Parcelable contract class

# v0.1.0

###### 2026/09/01

* `Hint` First release: each run executes one standalone script file; AutoJs6 built-in functions, the Java bridge, multi-file projects, and relative imports are not available yet
* `Feature` Add the standalone `bun` engine: put `"bun";` on the first line of a script to run JavaScript and TypeScript with the official Bun 1.4.0 Android executable; the actual command is `bun run --no-install <source>`, so dependencies are never installed automatically
* `Feature` Stream run output in real time: stdout and stderr come back in bounded oneway Binder callback chunks, while the final result reports only status and diagnostics without carrying the complete output stream
* `Feature` Keep runs under control: scripts execute in the isolated `:bun_runtime` plugin process, with explicit cancellation, a 60-second default timeout, runtime information queries, and prewarming
* `Feature` Ship official 64-bit Android payloads for `arm64-v8a` and baseline `x86_64`, plus single-ABI and `universal` packages
* `Feature` Deliver the full plugin experience: plugin discovery, permission-protected activation (Wake), complete PluginInfo metadata, and user documentation in 10 languages
* `Improvement` Adopt a versioned Binder contract that transfers source code over ParcelFileDescriptor, with a 16 MiB source limit and an 8 MiB combined output limit
* `Improvement` Launch Bun from Android's read-only native library directory and verify the size, SHA-256, and ELF properties of the pinned release archives and packaged binaries
* `Improvement` Verify that both packaged executables have PT_LOAD alignment of at least 16 KB, while honestly noting that testing in a real 16 KB Android environment is not complete yet
* `Improvement` Generate the README, plugin center instructions, and built-in changelog from validated JSON copy sources, and add CI checks for the build, Markdown, and runtime artifacts
* `Improvement` Set the provisional minimum to Android 14 (API 34): on a real API 31 device Bun's `close_range` syscall was killed by seccomp with `SIGSYS`, one Sony API 33 device passed unexpectedly but that does not prove portability, and real-device JS and TS Binder round-trip tests passed on API 35
