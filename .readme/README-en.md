<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <img src="https://bun.sh/logo.svg" alt="Bun Runtime" border="0" width="128" />
  </p>

  <p>Runs JavaScript and TypeScript with the independent Bun engine in an isolated Android process</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=534BAE&label=License"/></a>
  </p>
</div>

******

### Languages

******

The current README.md supports the following languages:

- English [en] # current
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ar.md)
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-es.md)
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-fr.md)
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ja.md)
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ru.md)
- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hans.md)
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-TW.md)

******

### Introduction

******

Bun Runtime is a standalone plugin that adds an optional modern script engine to AutoJs6: [Bun](https://bun.sh/). Once the plugin is installed and enabled, putting `"bun";` on the first line of a JavaScript or TypeScript file hands that file to a real Bun 1.4.0 engine instead of the built-in Rhino engine, so modern JavaScript syntax, TypeScript, and built-in Bun APIs such as `fetch` become directly usable on Android devices.

The plugin works in a straightforward way: AutoJs6 sends the script content to the plugin, the plugin launches the official Bun Android executable in its own isolated process, and the output plus the final result stream back to the AutoJs6 console in real time. This is genuine Bun, not an alias or emulation layer over Rhino or Node.js. On Android 17 or later, allow Nearby devices before enabling this plugin in the AutoJs6 plugin center. You can also manage this permission from the Settings page for this plugin. Without permission, the plugin stays disabled and automatic startup is skipped silently. The grant belongs to this plugin, independently of AutoJs6.

******

### Install and Use

******

1. Prepare the environment: install AutoJs6 build 5278 (6.8.0) or later on Android 13 (API 33) or later.
2. Install the plugin: download and install the APK matching the device from [Releases](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases). Choose `arm64-v8a` for most phones and tablets, `x86_64` for emulators or x86_64 devices, or `universal` when unsure (slightly larger, works on both).
3. Enable the plugin: open the AutoJs6 plugin center and enable Bun Runtime. If the freshly installed plugin shows as stopped, tap the `Activate` action shown by the host.
4. Run a script: put `"bun";` alone on the first line of a JavaScript or TypeScript file (including the quotes and the semicolon), then run the file from AutoJs6 as usual.

> Project files require a host that negotiates workspace archives: scripts under project.json/package.json can then use relative imports. Otherwise only one source snapshot is sent. Dependencies are never installed automatically (--no-install).

******

### Quick Start

******

Save the following content as a script file and run it to confirm that the Bun engine has taken over execution:

```javascript
"bun";

console.log(`Bun ${Bun.version}`);
console.log(process.platform);
```

If everything works, the first output line is `Bun 1.4.0` and the second line is `android`.

TypeScript files run directly as well, with no ahead-of-time compilation or extra configuration:

```typescript
"bun";

type Greeting = { name: string };
const greeting: Greeting = { name: "AutoJs6" };
console.log(`Hello, ${greeting.name} from Bun ${Bun.version}`);
```

More annotated, copy-and-run examples for network requests, private-workspace file I/O, stdout/stderr, and TypeScript types are available in [samples/](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/tree/master/samples). Every example stays within the current single-source and `--no-install` boundaries.

******

### Features

******

- A real Bun engine: scripts are executed directly by the official Bun 1.4.0 Android executable, with no transpilation and no forwarding to other AutoJs6 engines.
- TypeScript out of the box: TS files run directly without a compile step or extra configuration, and modern JavaScript syntax, single-file ESM syntax, and the Bun APIs available in the pinned Android build all work.
- Transparent execution: output such as `console.log` streams back to the AutoJs6 console in real time, and the final result reports the exit status, duration, and whether the run timed out or was cancelled.
- Stable and controllable: each script runs in an isolated plugin process, can be cancelled at any time, and is terminated automatically on timeout, so a misbehaving script never takes AutoJs6 down with it.
- Verifiable engine provenance: the bundled Bun executable corresponds byte for byte to the official release, and its tag, commit, size, SHA-256, and ELF properties are enforced during build and CI.
- Fully localized delivery: plugin metadata, plugin-center instructions, README, and changelog cover 10 languages, all generated from one validated source set.
- OpenCC conversions and common image APIs through the host client, including pixel reads, encoding, transforms, color searches and execution-owned image handles; host image file access has a separate opt-in grant.
- Bun supports screen capture with a separate opt-in grant, Android consent, timeout/cancellation cleanup and repeated authorization.
- Bun screenRecorder writes H.264 MP4 with optional microphone, app-playback or mixed AAC audio and screenshots during recording, with independent audio grants and cancellation cleanup.
- Bun accessibility, app operations and clipboard APIs aligned with the Node.js interfaces, with independent grants and packaged-app support.
- Bun file and persistent storage APIs with separate host-file grants and shared Node.js storage.
- Host database/sqlite APIs for Bun and Node.js Workers with parameterized queries, transactions and persistence.
- Sensor sampling and subscriptions for Bun and Node.js Workers with cancellation and automatic listener cleanup.
- Host Shell streaming, Shizuku authorization and process cleanup for Bun, Node.js and Workers.

******

### Current Limitations

******

- Project files require a host that negotiates workspace archives: scripts under project.json/package.json can then use relative imports. Otherwise only one source snapshot is sent. Dependencies are never installed automatically (--no-install).
- Rhino globals are not injected. Use the explicit SDK for documented host text, image, capture, UI/Compose, WebView and automation APIs. Unlisted APIs and arbitrary Java objects remain unsupported.
- No Java bridge: Bun scripts cannot directly access Java classes or objects in the AutoJs6 process.
- No full Bun toolchain promise: `bunx`, on-device executable output, runtime C compilation, and arbitrary native addons are outside the supported scope.
- Not a security sandbox: a Bun script runs as trusted code in the plugin process and can use the permissions granted to the plugin, so only run scripts you trust.

******

### FAQ

******

#### Why are AutoJs6 functions such as `click()` and `toast()` unavailable in Bun scripts?

Import `process.env.AUTOJS6_HOST_CLIENT_MODULE` and await `createHostClient()`. Host build 5572 with Bun Runtime 0.3.0 adds `host.app`, `host.accessibility` and `host.clipboard`. Enable their independent grants in Plugin Center; gestures need the additional `accessibility.gesture` grant. Packaged projects declare the same grants. Android accessibility-service authorization and clipboard foreground restrictions still apply. See [Host API](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/host-api.md) for all supported interfaces and limits. Bun file and persistent storage APIs with separate host-file grants and shared Node.js storage. (`host.files`, `host.storage`, `host.storages`; `files.control`, `storage.control`.)

#### Can I use npm packages?

Not by installing them on the device. The plugin always runs with `--no-install` and never downloads dependencies. If a third-party library is really needed, bundle the script and its pure-JS dependencies into a single file on a computer first, for example with `bun build`, then run that file on the device; packages that rely on native addons cannot be used this way.

#### Can a script `import` other files from the project?

Project files require a host that negotiates workspace archives: scripts under project.json/package.json can then use relative imports. Otherwise only one source snapshot is sent. Dependencies are never installed automatically (--no-install).

#### Why is Android 13 the minimum?

Bun invokes the Linux `close_range` system call (syscall 436), which the app seccomp allowlist on Android 12L and earlier does not include, so the Bun process is killed with `SIGSYS` (reproduced on a real API 31 device). Android 13 allows the call, and real-device tests on API 33 and API 35 passed. Supporting older versions requires patching Bun; see the roadmap for progress.

#### What happens when a script times out or prints too much?

A run is limited to 60 seconds by default; on timeout the Bun process is terminated and the result is marked as timed out. When combined stdout and stderr output exceeds 8 MiB, the run ends with an output-limit error instead of being silently truncated. In either case, split the task or reduce the amount of output.

#### Are 16 KB page-size devices supported?

16 KB: ELF and APK alignment checks pass. On Samsung SM-A566B (Android 16 / API 36, PAGE_SIZE=16384), the v0.2.1 development arm64-only APK with official Bun passed all 8 Binder tests twice without translation. The earlier ARM64-on-x86_64 AVD result remains translation-only; native x86_64 aborts even on a minimal script with exit code 134. This is device-scoped development evidence, not acceptance of a published Release APK or general 16 KB support.

#### Which APK should I install?

Most phones and tablets use `arm64-v8a`. Use baseline `x86_64` for emulators or x86_64 devices. When unsure, install `universal`, which contains both ABIs and is slightly larger but the safest choice.

#### Where can I troubleshoot installation and execution problems?

See the [troubleshooting guide (Chinese)](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/troubleshooting.md) for a minimal script, symptom-based checks for activation, Android/ABI/page size, timeouts, output limits and imports, and the information needed in a bug report.

******

### Compatibility

******

- Engine: official Bun 1.4.0, tag `bun-v1.4.0`, revision `1.4.0+34cbb9a40`, commit [`34cbb9a40b4bd1bd767d134a7065e66c2432a676`](https://github.com/oven-sh/bun/commit/34cbb9a40b4bd1bd767d134a7065e66c2432a676).
- System: Android 13 (API 33) or later, with official 64-bit executables for `arm64-v8a` and baseline `x86_64`. Android 9 through 12L (API 28 through 32) are not supported yet; the FAQ above explains why. Real-device tests on API 33 and API 35 passed.
- Host: AutoJs6 build 5278 or later, with Bun runtime contract version 1.
- Per-run bounds: source up to 16 MiB, combined stdout and stderr output up to 8 MiB, and a default timeout of 60 seconds.
- Packages: single-ABI APKs keep installs smaller, while the larger `universal` APK contains both supported ABIs.
- Test evidence: the [generated compatibility matrix (Chinese)](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/compatibility/MATRIX.md) lists devices, API levels, ABIs, page sizes and results for each recorded suite. Official, experimental, translated and failed runs retain their own scope; these records do not broaden published support.

******

### Permissions and Integrity

******

- A separately locked, read-only supervisor handles timeout, cancellation and output limits, including scripts that ignore SIGTERM. It reaps the direct Bun child; it is not a sandbox or a manager for arbitrary detached descendants.
- The exported activation (Wake), info, and runtime components are protected by `org.autojs.permission.PLUGIN`, and AutoJs6 still performs its normal plugin authorization checks.
- The script snapshot is staged in a private per-run directory, and the Bun executable is launched from Android's read-only native library directory instead of being copied to writable storage.
- The repository lock records both the official release archives and the binaries packaged into the APK; CI rejects any drift in size, SHA-256, or ELF properties before building.
- The plugin declares Internet access because trusted Bun scripts may use network APIs such as `fetch`. The plugin is not a sandbox; only run scripts you trust.

******

### Execution errors and troubleshooting

******

Messages use the Android language setting for the plugin. Low-level diagnostic details and Bun output may remain in English.

- If Bun Runtime is not activated or enabled, open Plugin Center in AutoJs6, authorize and enable the plugin, and use Activate if the host shows it.
- The official plugin requires Android 13 (API 33) or later. Android 9 through 12L cannot run it; lowering the manifest requirement does not make the runtime compatible.
- `TIMEOUT`: Bun execution timed out. Shorten the task or adjust the execution timeout within the allowed limit.
- `OUTPUT_LIMIT`: Bun output exceeded the configured byte limit. Reduce stdout and stderr output, then run the script again.
- `RUNTIME_UNAVAILABLE`: Bun Runtime is unavailable. Check device compatibility and reinstall the plugin if its files are incomplete.

******

### Plugin Interface

******

This section is for AutoJs6 host and plugin developers; regular users can skip it. The stable identifiers and limits are:

```text
application id: io.github.supermonster003.autojs6.plugin.bun.runtime
plugin id: bun-runtime
engine: bun
variant: bun-1.4.0-android
service action: org.autojs.plugin.bun.RUNTIME
service category: bun
aidl interface: org.autojs.plugin.bun.runtime.api.IBunRuntimePlugin
contract version: 1
aidl methods: getInfo(), getRuntimeInfo(), runScript(request, source, callback), cancelScript(executionId), prewarmRuntime()
minimum host build: 5278 (6.8.0)
source limit: 16 MiB
combined stdout/stderr streaming budget: 8 MiB
default timeout: 60 seconds
```

`BunRuntimeService` is discovered by action `org.autojs.plugin.bun.RUNTIME` and category `bun`. It accepts the source through `ParcelFileDescriptor` and an execution ID in the request, then runs `bun run --no-install <source>` while the synchronous `runScript` call remains active. Stdout and stderr are sent only as bounded chunks through the oneway callback. The returned terminal Bundle and `finished` event contain status and diagnostic summary fields, never the complete output streams, which keeps each Binder transaction below its size limit. The service supports explicit cancellation and runtime prewarming and runs in `:bun_runtime`.

16 KB: ELF and APK alignment checks pass. On Samsung SM-A566B (Android 16 / API 36, PAGE_SIZE=16384), the v0.2.1 development arm64-only APK with official Bun passed all 8 Binder tests twice without translation. The earlier ARM64-on-x86_64 AVD result remains translation-only; native x86_64 aborts even on a minimal script with exit code 134. This is device-scoped development evidence, not acceptance of a published Release APK or general 16 KB support.

******

### Roadmap

******

The roadmap answers two questions: what works now and what comes next. Checked items describe the actual behavior of the current version; unchecked items (multi-file projects, an AutoJs6 capability bridge, broader Android version support, Bun upgrades, and more) are plans, not promises of current support.

- [View ROADMAP.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/ROADMAP.md)

******

### Release History

******

#### v0.23.0

_2026/12/03_

- `Feature` host.camera matches the camera module of AutoJs6 scripts (requires 3-Prism Camera 1.0.0 or later and AutoJs6 6.8.1 or later): list lenses, take pictures, and open a session to analyze frames one by one and control the flash, zoom, exposure and focus, with results returned as Promise values; each frame is recycled automatically when its callback ends, and when a script falls behind, newer frames replace older ones and are counted as dropped; only the new camera.control authorization is required: frame analysis and pictures need no image authorization (pictures are recycled with host.camera.recycle); samples/camera-frames.bun.js demonstrates frame analysis and taking a picture
- `Feature` When a camera session closes, the close event reports the reason (script, host, pluginUi, cameraDisconnected, policy, error); when the user takes over the camera in the 3-Prism Camera interface (pluginUi), the current execution ends, as in AutoJs6 scripts
- `Feature` host.video / host.audio match the video / audio modules of AutoJs6 scripts (requires AutoJs6 6.8.1 or later; processing such as trimming and converting also requires 3-Slate Studio): screen and sound recording, media info, trimming, concatenation, speed changes, transcoding, frame extraction, GIF conversion, mixing, subtitles and the other methods, plus their Async forms, return Promise values; onProgress in the options receives progress, and onStop runs after a recording ends; the new mediastudio.control authorization is required, screen recording also requires the screen.capture and screen.record authorizations, recording microphone sound (audio.record included) also requires the screen.record.microphone authorization, and recording playback sound also requires the screen.capture and screen.record.playback authorizations
- `Feature` host.speech.prepare / prepareAsync / release and host.speech.resident match the speech module of AutoJs6 scripts (requires AutoJs6 6.8.1 or later and a 3-Macaw Speech version that supports loading in advance and the resident wake word): prepare loads the speech engines in advance, with keepLoaded they stay loaded after the script ends, and release gives the kept engines back; host.speech.resident reads and writes the resident wake words and their actions, turns resident wake on or off, and receives hits through on('hit'); the existing speech.control authorization covers them, all results are Promise values, and when the plugin or AutoJs6 does not support them, the calls reject with FEATURE_UNAVAILABLE and host.speech.resident.enabled is false
- `Feature` host.pdf matches the pdf module of AutoJs6 scripts (requires 3-Paper PDF 1.0.0 or later and AutoJs6 6.8.1 or later): reading info, text, outlines and images, searching, rendering pages to images, merging (displayNames in the options sets the outline title of each file), splitting, extracting, deleting, reordering and rotating pages, creating PDF files from images, text or HTML, encryption and decryption, opening documents and the viewer and the other methods, plus their Async forms, return Promise values that cancel(), a signal (AbortSignal) or timeoutMs (milliseconds) in the options can stop, whichever of signal and timeoutMs comes first, and onProgress in the options receives progress; text returns {texts, pages, sources}, the outline array of outline also has truncated, true when the outline was too large and only its beginning came back, and render writes a PNG file by default or returns Base64 when encoding is 'base64', and the results of writing files carry warningCodes next to warnings (English notes), a fixed code per note so that scripts can show their own text by code (requires 3-Paper PDF 1.1.0, null with earlier versions); the new pdf.control authorization is required, and recognizing pages with OCR also requires the ocr.control authorization
- `Feature` host.pdf adds the methods of AutoJs6 scripts for reading and filling forms (forms, fillForm), watermarks (watermark), headers, footers and page numbers (stamp), adding a text layer (addTextLayer), compression (compress), editing the document information (setInfo) and outline (setOutline) and making searchable PDF files (makeSearchable), plus their Async forms, also on opened documents (requires 3-Paper PDF 1.1.0 or later; with 1.0.0 they reject with UNSUPPORTED and an upgrade hint); they use the pdf.control authorization, and makeSearchable also requires the ocr.control authorization; fields named signal or timeoutMs in the fillForm values are filled as form fields, not taken as cancellation options
- `Feature` Arguments of host.pdf above 32 KiB reach AutoJs6 through a private temporary file of the plugin automatically, so a long outline can be written back or a PDF generated from a long text; arguments take up to about 16 MiB, and larger ones fail with an error naming the limit (requires AutoJs6 6.8.1 or later)
- `Feature` host.xlsx matches the xlsx module of AutoJs6 scripts (requires 3-Tally Sheet 1.0.0 or later and AutoJs6 6.8.1 or later): reading and writing xlsx, xls, csv and tsv sheets, appending rows, converting formats, merging, splitting and removing duplicates, encryption and decryption, opening workbooks to edit cells, styles, merged cells, conditional formats and data validation, streaming writes of large sheets, opening the sheet viewer and the other methods, plus their Async forms, return Promise values that cancel() can stop, and onProgress in the options receives progress; sheet.eachRow calls a callback for each chunk of rows or reads the chunks with for await, and dates are read and written as Date; the new xlsx.control authorization is required and covers reading, writing files and the viewer
- `Feature` host.xlsx sheets have the live index, rows, cols and dimension properties of AutoJs6 scripts, each read returning a Promise of the current value; sheet viewer sessions have the same event members as in AutoJs6 scripts (emit, emitSticky, prependListener, listeners, setMaxListeners and others); in streaming writes, calls that are not awaited still run in script order, and after a send fails or is cancelled with cancel(), only the rows the plugin has not yet accepted are sent again, so no row is written twice
- `Feature` host.xlsx adds the methods of AutoJs6 scripts for filling templates (fill), rendering sheets as images (renderImage, also on opened sheets), adding, reading, updating and removing the charts of a sheet (addChart, charts, updateChart, removeChart) and adding charts while streaming (writer.addChart), plus their Async forms (requires 3-Tally Sheet 1.1.0 or later; with 1.0.x they reject with UNSUPPORTED and an upgrade hint); without an output path, renderImage returns an image like those of host.images, recycled with host.images.recycle; these methods also need only the xlsx.control authorization; with 3-Tally Sheet 1.1.0, ods spreadsheets can also be read and written (except by streaming writes)
- `Feature` host.xlsx XlsxError carries the cause, sheet and ref properties when known, as in AutoJs6 scripts; when renderImage rejects with LIMIT_EXCEEDED for going beyond the limits of one image, the maxScale property gives the largest scale that fits
- `Feature` format option of the host.xlsx.fill method, for choosing the output format (xlsx, xlsm, xls or ods), taking precedence over the extension of the output path
- `Improvement` Fetching and recycling camera analysis frames does not count toward the limit of 1024 host calls per execution, so long analyses are not cut off by it
- `Improvement` Calls that check progress and results during recording and processing do not count toward the limit of 1024 host calls per execution, so long recordings or processing are not cut off by it
- `Improvement` The host.video / host.audio TypeScript declarations (generated from those of the Node.js plugin) follow the 3-Slate Studio options item by item: the options and results of every method and the fields of a compose timeline have exact types, so editors can suggest and check them; forms the plugin does not take (the webp format of frames, height in frame / thumbnail, a dither string in toGif) are gone from the declarations, and flip accepts both; without a size, host.video.record takes a default size that fits the H.264 encoders of the device
- `Improvement` The TypeScript declaration of host.images.getScreenCaptureOptions gains the shared and participants properties (requires AutoJs6 6.8.1 or later), telling whether this execution shares its screen capture session with other scripts, executions or web pages and how many participants the session currently has
- `Improvement` The host.speech TypeScript declarations (generated from those of the Node.js plugin) gain the new options and fields of 3-Macaw Speech 1.7.0 (requires AutoJs6 6.8.1 or later): the timestamps option of recognition, listen and the thenListen of wake with the timed words of the results, the autoYield of wake (yield the microphone while another app records), the autoYield of host.speech.resident.set and the paused / autoYield that get returns, the error code MICROPHONE_BUSY, and the feature names speechTimestamps, speechPause and speechAutoYield; pausing and resuming wake are offered by AutoJs6 scripts only, host.speech has no such members
- `Improvement` In packaged apps built with AutoJs6 6.8.1 or later, host.gallery, host.camera, host.terminal, host.installer, host.plugins.tools and host.yolo are unavailable (these modules are only provided in AutoJs6) and behave as in AutoJs6 scripts: isAvailable returns false, terminal.state returns 'unavailable', installer.status returns {available: false, reason}, installer.authorizer.available and plugins.tools.list / providers return an empty array, and the other methods reject with PACKAGED_APP_UNAVAILABLE, whether or not the corresponding plugin is installed on the device
- `Improvement` In packaged apps built with AutoJs6 6.8.1 or later, host.video / host.audio can only record and host.files.batchRename keeps only its history members (processing and renaming need plugins that are only used in AutoJs6), and they behave as in AutoJs6 scripts: video / audio isAvailable returns false and cancelAll returns 0, batchRename.isAvailable returns false, history returns an empty array, deleteHistory returns false, clearHistory returns 0, undo rejects with UNDO_UNAVAILABLE, and the other methods reject with PACKAGED_APP_UNAVAILABLE, whether or not the corresponding plugin is installed on the device
- `Improvement` Rewrote the instructions shown in Plugin Center in five parts: getting started, main features, using it in scripts, requirements and FAQ
- `Improvement` Links to the AutoJs6 documentation in the Plugin Center instructions, the README and the comments of the TypeScript declarations (host-client.d.mts) now point to GitHub Pages (supermonster003.github.io/AutoJs6-Documentation)

#### v0.22.0

_2026/11/01_

- `Feature` Bun.file and node:fs can read and write shared storage (such as /sdcard): the plugin now declares "All files access", which must be enabled in system settings; when a script reports EACCES / EPERM for shared storage, AutoJs6 shows a prompt with a link to that settings page, at most once per execution, without changing the error itself
- `Feature` The host util, species, s13n, cvt, fmt, jsox, pinyin and global data functions match AutoJs6 scripts
- `Feature` The host colors / Color, files, zip, mime, timing recorder, storages and mediainfo match AutoJs6 scripts; global open, Color, axios, dayjs, pangu, cheerio and i18n
- `Feature` The host app, shell and shizuku modules and ShellProcess match AutoJs6 scripts, returning results as Promise values
- `Feature` The host autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build and extended notifications members match AutoJs6 scripts; host.global.install() installs global system functions and R on globalThis
- `Feature` The host device, sensors and media match AutoJs6 scripts
- `Feature` The host ui, floaty, web, compose, terminal, toast and console match AutoJs6 scripts, with interfaces displayed in AutoJs6; the new terminal.control, floaty.control, floaty.raw and floaty.touch authorizations are required
- `Feature` The host automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector and events key/touch listeners match AutoJs6 scripts; the new accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control and yolo.control authorizations are required
- `Feature` The host colors.theme, gallery (requires 3-Maple Image), files.batchRename (requires Batch Rename), speech.speaker, speech.diarize, speech.detectLanguage and speech.tag; the new theme.control, gallery.control and batchrename.control authorizations are required and disabled by default; independently signed packaged apps cannot call 3-Maple Image or Batch Rename
- `Feature` Flow objects provide await() and sync(timeout), both returning Promise values, used as await chain.sync(); exceeding timeout (milliseconds) rejects with TIMEOUT while the flow continues, as in AutoJs6 scripts
- `Fix` A terminal session waitFor immediately followed by write could miss rapidly echoed output and time out
- `Fix` Calling web.cancelFileChooser() immediately after chooseFiles() could leave the file chooser open
- `Fix` Relative paths in files.open, files.toFile and zip were not resolved against the script directory, preventing files alongside the script from being found
- `Fix` shell.exec could occasionally fail with ERR_STREAM_DESTROYED when a command finished very quickly
- `Fix` WIDTH / HEIGHT and setScreenMetrics scaling did not use the full screen dimensions
- `Improvement` The maximum number of host authorizations per request increased from 64 to 128
- `Improvement` ocr results include a read-only extras object, and option declarations include recognition options such as useOpenCL and mergeLine
- `Improvement` Type declarations for host.speech.models.list include updateAvailable and latestVersionCode to indicate whether an installed model has a newer version (requires 3-Macaw Speech 1.4.0 or later)

#### v0.21.0

_2026/10/22_

- `Feature` ai.agent task controls, events and registered-script context/results for Node.js, Bun and Workers, with explicit authorization for packaged applications

##### For more release history

- [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/app/src/main/assets/doc/CHANGELOG-en.md)

******

### Build and Verification

******

Git LFS must materialize both pinned runtime binaries before verification or Gradle packaging. The standard local checks are shown below; building requires JDK 17 or later, Node.js, and Android SDK 36.

```powershell
node tools\bun-runtime\verify-runtime.mjs
node --test tools\bun-runtime\release\release-asset-common.test.mjs
py .python\generate_markdown.py --check
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug :app:assembleDebugAndroidTest :app:lintDebug
```

******

### Localization and Docs Generation

******

Edit the JSON and Markdown templates, then run `py .python/generate_markdown.py`. Do not edit generated README, changelog, or plugin-instruction files by hand. `--check` validates language shape, version alignment, localized resources, orphan artifacts, and generated-file drift without writing files.

```text
.readme/common.json
.readme/lang_*.json
.readme/template_readme.md
.readme/template_plugin_instruction.md
.changelog/lang_*.json
.changelog/template_changelog.md
.python/generate_markdown.py
app/src/main/assets/doc/CHANGELOG-*.md
app/src/main/res/values*/strings.xml
app/src/main/res/raw*/plugin_instruction.md
```

******

### License

******

Plugin code is licensed under the [Mozilla Public License 2.0](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE). The bundled official Bun executable contains Bun's MIT-licensed code plus statically linked JavaScriptCore and WebKit under LGPL-2 and other third-party components under their own licenses. Applicable Releases publish a public license/relinking notice and the matching corresponding-source assets separately from the APKs in the same Release, with a machine-readable manifest and SHA256SUMS verified by automated technical checks. See [Third-Party Notices](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md) and Bun's pinned [LICENSE.md](https://github.com/oven-sh/bun/blob/bun-v1.4.0/LICENSE.md).

******

### Links

******

- AutoJs6 project: https://github.com/SuperMonster003/AutoJs6
- Bun official site: https://bun.sh/
- Pinned Bun release: https://github.com/oven-sh/bun/releases/tag/bun-v1.4.0
- Third-party notices: https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/16kb.md)
