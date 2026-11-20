import { createHostClient, type HostClient, type ScreenInfo, type RuntimeAxios, type RuntimeShell, type RuntimeUi, type RuntimeFloaty, type RuntimeWeb,
  type RuntimeTerminal, type RuntimeConsole, type RuntimeCompose, type RuntimeVideo, type RuntimeAudio, type RuntimePdf, type RuntimeXlsx, type ImageHandle } from "../../app/src/main/assets/autojs6/host-client.mjs";

const host: HostClient = await createHostClient();
const traditional: string = await host.opencc("汉语", "s2t");
await host.opencc.convert("汉语", "S2TW");
await host.opencc.jp2twi("漢字");
// @ts-expect-error null text is not silently converted into a string
await host.opencc.s2t(null);
// @ts-expect-error unknown conversion types are not advertised as supported
await host.opencc("汉字", "unknown");
const matrix: string[][] = await host.pinyin.convert("北京上海", { style: "TONE" });
const compact: string[][] = await host.pinyin.compact(matrix);
const readings: string[][] = await host.pinyin4j.readings("重庆", { romanization: "HANYU_PINYIN" });
const info: ScreenInfo = await host.coordinates.getInfo();
const width: number = await host.coordinates.cX();
await host.coordinates.cX(360, 720, false);
await host.coordinates.cY(0.5, true);
await host.coordinates.cXy(0.5, "16:9", "auto");
await host.coordinates.cYx(1, null, true);
await host.coordinates.setScaleBases(720, 1280);
await host.console.setTitle("Bun");
await host.console.setContentTextColors("#ffffff", 0xff000000);
await host.console.setContentTextColors([null, "#ffffff"]);
await host.console.setContentTextColors({ warn: "#ff8800", info: null });
await host.console.setTitleBackgroundTint(null);
// @ts-expect-error a standalone null is not a color; null is allowed in lists/maps
await host.console.setContentTextColors(null);
await host.coordinates.cX("360");
await host.coordinates.cY("0.5", true);
await host.coordinates.cXy("0.5", "16:9");
await host.coordinates.cYx("360", 1080, false);
// @ts-expect-error an explicit undefined coordinate is rejected, unlike cX() with zero arguments
await host.coordinates.cX(undefined);
// @ts-expect-error cross-axis coordinates also require a defined first argument
await host.coordinates.cXy(undefined);
// @ts-expect-error unknown host methods should not autocomplete as callable
await host.pinyin.missing();
const image = await host.images.fromBytes(new Uint8Array([137, 80, 78, 71]));
const pixels: readonly number[] = (await host.images.readPixels(image)).data;
const bytes: Uint8Array = await host.images.toBytes(image, { format: "png" });
await host.images.rotate(image, 90, { filter: false });
await host.images.flip(image, false, true);
await host.images.scale(image, 2, { interpolation: "nearest" });
await host.images.gaussianBlur(image, [3, 3], { sigmaX: 1 });
await host.images.detectsColor(image, -65536, 0, 0, 0);
await host.images.recycle(image);
// @ts-expect-error Bun only returns encoded bytes; raw RGBA is a Node-specific transport
await host.images.toBytes(image, "rgba");
const authorized: boolean = await host.images.requestScreenCapture({orientation:"portrait",timeoutMs:60_000});
const captured = await host.images.captureScreen();
await host.images.recycle(captured);
const stopped: boolean = await host.images.stopScreenCapture();
// @ts-expect-error capture reads the authorized display, not an arbitrary source
await host.images.captureScreen("camera");
void [authorized, stopped];
await host.screenRecorder.start("capture.mp4", {width:320,height:180,frameRate:30,bitRate:1000000});
const recording=await host.screenRecorder.getStatus();
if(recording.state!=="idle") { const width:number=recording.width; void width; }
const movie=await host.screenRecorder.stop();
if(movie) { const audio:boolean=movie.audio; const bytes:number=movie.size; const source: import('../../app/src/main/assets/autojs6/host-client.mjs').ScreenRecordingAudioSource=movie.audioSource; void [audio,bytes,source]; }
const cancelled:boolean=await host.screenRecorder.cancel();void cancelled;
await host.screenRecorder.start("audio.mp4", {audio:"microphone"});
await host.screenRecorder.start("audio.mp4", {audio:"playback"});
await host.screenRecorder.start("audio.mp4", {audio:"mixed"});
await host.screenRecorder.start("silent.mp4", {audio:false});
// @ts-expect-error select an explicit source rather than an ambiguous true
await host.screenRecorder.start("capture.mp4", {audio:true});
void [pixels, bytes];
void [compact, readings, info, width, traditional];
const isList: boolean = host.util.isArray([1]) && host.species.isObject({}) && host.global.isInteger(1);
const speciesName: string = host.species("text");
const sum: number = host.jsox.mathx.sum(1, 2) + host.global.randomInt(1, 6);
const kibibytes: number = host.cvt.bytes(1024, "KB");
const readable: string = host.fmt.bytes(2048);
const dpPixels: number = host.util.dpToPx(8) + host.util.version.sdkInt;
const ints = await host.util.java.array("int", 2);
const pinyinStyle: 1 = host.pinyin.STYLE_TONE;
host.jsox.extend("Mathx");
const axiosResponse: RuntimeAxios.Response<{ ok: boolean }> = await host.global.axios.get<{ ok: boolean }>("http://127.0.0.1/", { timeout: 1000, params: { q: 1 } });
const axiosOk: boolean = axiosResponse.data.ok && host.global.axios.isAxiosError(null) === false;
const axiosInstance = host.global.axios.create({ baseURL: "http://127.0.0.1/" });
await axiosInstance.post("/items", { name: "x" }, { headers: { "X-Custom": "1" } });
void [axiosOk, host.global.axios.VERSION.length];
// @ts-expect-error axios configurations are objects
await host.global.axios.get("http://127.0.0.1/", "config");
// Rhino app / shell / shizuku members (api-coverage P4.1a).
const killed: boolean = await host.app.kill("com.example") && await host.app.launchDual("com.example") && await host.app.isDualInstalled("com.example");
const apk = await host.app.getApkInfo("/sdcard/example.apk");
const command: RuntimeShell.ShellCommandResult = await host.shell.execCommand("id", true);
const foreground: string = await host.shell.currentPackage() + await host.shizuku.currentComponent() + host.shell.getCommand("ls", { l: true });
await host.shell.Home(); await host.shell.Tap(1, 2); host.shell.SetScreenMetrics(1080, 2400);
const shizukuState = await host.shizuku.state;
const spawned = host.shell.spawn("cat"); const alive: boolean = spawned.isAlive(); const label: string = spawned.toString();
void [killed, apk, command.code, foreground, shizukuState.isOperational, alive, label, spawned.getInputStream(), spawned.listenerCount("exit")];
// @ts-expect-error KeyCode takes a number or a string
await host.shell.KeyCode(true);

// Files and data family of Rhino (api-coverage P4.2b): colors / Color, zip, mime, the timing recorder and the global libraries.
const hex: string = host.colors.toHex(host.colors.rgb(255, 128, 0));
const color = host.global.Color("#ff8000");
const mediaType: string | null = host.mime.getType("text/plain");
host.recorder("p4.2b");
const size: string = host.files.getHumanReadableSize(1024);
const zipped = await host.zip.open("/sdcard/a.zip");
const day: string = host.global.dayjs("2020-01-02").format("YYYY-MM-DD");
// api-coverage P4.1c: Rhino's synchronous Build fields with device.info.
const deviceBrand: string | undefined = host.device.brand;
const deviceSdkInt: number | undefined = host.device.sdkInt;
// @ts-expect-error the Build fields are read-only
host.device.buildId = "x";
// The rest of the startup snapshot (Q154 (a)), the Promise getters and the hardware identifiers (Q153 (a)).
const pageSize: number | undefined = host.device.pageSize;
const marketName: string | undefined = host.device.getMarketName?.();
const miui: boolean | undefined = host.device.roms.isMiui?.();
const backgroundStart: Promise<boolean> = host.device.roms.isBackgroundStartGranted();
const rotation: Promise<number> = host.device.rotation;
const imei: Promise<string | null> = host.device.getIMEI();
await host.device.keepAwake(1, 1000);
// Rhino's sensors (Q147 (a)) and media (Q149 (a) / Q152 (a)).
const light = host.sensors.register("light", host.sensors.delay.ui);
light?.on("change", (event: unknown, value: number) => void value);
light?.unregister();
const session = await host.media.playMusic("/sdcard/a.mp3", 0.5, true);
const sessionStatus = await session.status();
const scanned: boolean = await host.media.scanFile("/sdcard/a.mp3");
const position: number = await host.media.getMusicCurrentPosition();
// Rhino's console output (AutoJs6 api-coverage P4.3, D-10): synchronous, with Rhino's global names next to the controls.
host.console.log("%s", 1);
host.console.err(new Error("e"));
host.console.trace("t", "warn");
const asserted: typeof host.console = host.console.assert(() => true, "message");
host.console.timeEnd(null);
await host.console.openConsole(true);
// @ts-expect-error console.log returns nothing to await on
const logged: Promise<void> = host.console.log("x");
// Rhino's toast family (AutoJs6 api-coverage P4.3): Rhino's argument forms, dismissAll and the globals on host.global.
const shown: { shown: boolean } = await host.toast("t", "long", true);
await host.toast(1, false, "f");
const dismissed: void = await host.toast.dismissAll();
await host.global.toastLog();
await host.global.toastwarn("w", "s");
const uiThread: false = host.global.isUiThread();
// @ts-expect-error toastInfo takes the text
host.global.toastInfo();
// Rhino's automation family (AutoJs6 api-coverage P4.4): automator / auto over the accessibility grants, local threads /
// continuation / timers, recognition modules and the family's globals on host.global.
const clicked: boolean = await host.automator.click(1, 2);
await host.automator.swipe([0, 0], [10, 10], 300);
await host.auto.waitFor(5000);
const running: boolean = (await host.auto.state).isRunning;
const counter: number = host.threads.atomic(1).incrementAndGet();
const resumed: false = host.continuation.enabled;
clearTimeout(host.timers.keepAlive(100));
const text: string = await host.ocr.mlkit.recognizeText({ id: "img" });
const ocrQuad: readonly number[] | undefined = (await host.ocr.paddle.detect({ id: "img" }, { useOpenCL: true, useSlim: false, cpuThreadNum: 2, detLongSize: 960, scoreThreshold: 0.5, useCls: true, detLimitSideLen: 960, maxSideLen: 1024, boxScoreThresh: 0.5, mergeLine: true }))[0]?.extras.quad;
const codes: readonly string[] = await host.qrcode.recognizeTexts("/sdcard/qr.png");
const detector = await host.yolo.load("/sdcard/model", { component: "p/c" });
await detector.close();
await host.global.press(1, 2, 50);
await host.global.sleep(10, 20);
// @ts-expect-error threads.atomic takes a number or a shared buffer
host.threads.atomic("1");
// Rhino's other console window controls (AutoJs6 api-coverage P4.3).
const consoleShowing: boolean = await host.console.isShowing();
await host.console.setGravity(17);
await host.console.configure({ title: "t", size: [400, 600] });
const line: string = await host.console.rawInput("name?");
const evaluated: unknown = await host.console.input();
// Rhino's UI family (AutoJs6 api-coverage P4.3): the content view members of ui, floaty, web, terminal, console.build and the
// web globals with ComposeError on host.global.
await host.ui.layout("<frame><text id='t'/></frame>");
const rootView: RuntimeUi.NativeViewHandle | null = host.ui.root;
const barHeight: number = await host.ui.getStatusBarHeight({ withDimen: false });
const floatyWindow: RuntimeFloaty.FloatyWindow = await host.floaty.window("<frame/>");
await floatyWindow.setPosition(1, 2);
const raw: RuntimeFloaty.RawWindow = await host.floaty.rawWindow("<frame/>");
await raw.setTouchable(false);
const socket: RuntimeWeb.WebSocket = host.web.newWebSocket("wss://example.com", { headers: { a: "b" } });
socket.send(host.web.ByteString.encodeUtf8("hi"));
const terminalSession: RuntimeTerminal.TerminalSession = await host.terminal.open({ cwd: "/sdcard" });
const matched: string = await terminalSession.waitFor(/ready/, 1000);
const configurator: RuntimeConsole.ConsoleConfigurator = host.console.build({ title: "t" }).setSize(1, 2);
await configurator.show();
const composeError: RuntimeCompose.ComposeError = new host.global.ComposeError("bad", "INVALID_ARGUMENT");
// @ts-expect-error floaty.window takes a layout
host.floaty.window();
const screenRecording: RuntimeVideo.ScreenRecording = await host.video.record(null, { audio: "none", onStop: info => info.path });
const recorded: RuntimeVideo.RecordResult = await screenRecording.stop();
const trimmed: RuntimeVideo.ProcessResult = await host.audio.trim("/sdcard/a.m4a", { start: 0, end: 1000, onProgress: p => p.percent });
const voice: RuntimeVideo.Recording = await host.audio.record({ format: "m4a" });
const probed: RuntimeAudio.API["probe"] = host.audio.probe;
// @ts-expect-error trim takes options
host.video.trim("/sdcard/a.mp4");
const pdfText: RuntimePdf.TextResult = await host.pdf.text("/sdcard/a.pdf", { pages: "1-2", onProgress: p => p.percent });
const pdfShot: RuntimePdf.RenderedBase64 = await host.pdf.render("/sdcard/a.pdf", 1, { encoding: "base64" });
const pdfFile: RuntimePdf.RenderedFile = await host.pdf.renderAsync("/sdcard/a.pdf", 1);
const pdfJob: RuntimePdf.PdfPromise<RuntimePdf.PdfResult> = host.pdf.merge(["/sdcard/a.pdf", "/sdcard/b.pdf"], "merged.pdf", { signal: AbortSignal.timeout(60000) });
const pdfCancelled: boolean = pdfJob.cancel();
const pdfDocument: RuntimePdf.PdfDocument = await host.pdf.open("/sdcard/a.pdf");
const pdfSession: RuntimePdf.PdfViewSession = (await host.pdf.view("/sdcard/a.pdf")).on("close", event => event.reason);
const pdfError: RuntimePdf.PdfError = new host.pdf.PdfError("bad", "INVALID_ARGUMENT");
void [pdfText.sources, pdfShot.base64, pdfFile.path, pdfCancelled, pdfDocument.pageCount, pdfSession.page, pdfError.code];
// Contract version 2 (3-Paper PDF 1.1.0, P6.10).
const pdfFields: RuntimePdf.PdfFormField[] = await host.pdf.forms("/sdcard/a.pdf");
const pdfFilled: RuntimePdf.FillFormResult = await host.pdf.fillForm("/sdcard/a.pdf", "b.pdf", { signal: "on", age: 3 }, { flatten: true });
const pdfSmaller: RuntimePdf.CompressResult = await host.pdf.compress("/sdcard/a.pdf", { onProgress: p => p.stage });
const pdfSearchable: RuntimePdf.SearchableResult = await pdfDocument.makeSearchableAsync("c.pdf");
void [pdfFields.length, pdfFilled.filled, pdfSmaller.images.recompressed, pdfSearchable.ocrPages];
// @ts-expect-error render takes a page
host.pdf.render("/sdcard/a.pdf");
await host.pdf.fromHtml("<p>x</p>", "x.pdf", { javaScript: false, signal: new AbortController().signal });
// @ts-expect-error a signal is an AbortSignal
host.pdf.info("/sdcard/a.pdf", { signal: 1 });
await host.pdf.merge(["/sdcard/a.pdf", "/sdcard/b.pdf"], "merged.pdf", { timeoutMs: 60000, displayNames: ["Cover", null] });
// @ts-expect-error timeoutMs is a number of milliseconds
host.pdf.info("/sdcard/a.pdf", { timeoutMs: "10" });
// @ts-expect-error displayNames hold strings or null
host.pdf.merge(["/sdcard/a.pdf"], "merged.pdf", { displayNames: [1] });
// The choices of the host (3-Paper board Q140 (A)) and the close reasons it sends (Q143 (A)).
await host.pdf.text("/sdcard/a.pdf", { layout: "raw", ocr: true, ocrOptions: { mode: "rapid" } });
// @ts-expect-error layout is 'reading' or 'raw'
host.pdf.text("/sdcard/a.pdf", { layout: true });
// @ts-expect-error ocrOptions.mode names an OCR engine
host.pdf.text("/sdcard/a.pdf", { ocr: true, ocrOptions: { mode: "tesseract" } });
await host.pdf.fromImages(["/sdcard/a.png"], "a.pdf", { pageSize: "A4", fit: "cover", orientation: "landscape" });
// @ts-expect-error fit is 'contain' or 'cover'
host.pdf.fromImages(["/sdcard/a.png"], "a.pdf", { fit: "fill" });
// @ts-expect-error outline is 'merge' or 'none'
host.pdf.merge(["/sdcard/a.pdf"], "merged.pdf", { outline: "flat" });
const pdfReasons: RuntimePdf.CloseReason[] = ["closed", "replaced", "timeout", "host", "finished", "overflow", "error"];
const pdfStages: RuntimePdf.ProgressStage[] = ["opening", "processing", "writing", "ocr"];
void [pdfReasons, pdfStages];
const xlsxRows: any[] = await host.xlsx.read("/sdcard/a.xlsx", { sheet: 1, mode: "stream", header: true, limit: 10 });
const xlsxJob: RuntimeXlsx.XlsxPromise<RuntimeXlsx.SheetResult> = host.xlsx.write("/sdcard/o.xlsx", [["when"], [new Date()]], { autoFilter: true, freeze: 1, onProgress: p => p.percent });
const xlsxConverted: RuntimeXlsx.SheetResult = await host.xlsx.convertAsync("/sdcard/a.csv", { format: "xlsx", sourceEncoding: "GBK" });
const xlsxSplit: RuntimeXlsx.SplitResult = await host.xlsx.split("/sdcard/a.xlsx", null, { by: { column: "C" }, sheet: 1 });
await host.xlsx.write("/sdcard/f.xlsx", [[{ f: "SUM(1,2)", style: { font: { bold: true } } }], { A: 1 }], { formulas: true });
// @ts-expect-error onProgress belongs to the progress methods
host.xlsx.info("/sdcard/a.xlsx", { onProgress: () => {} });
// @ts-expect-error read takes header as a boolean
host.xlsx.read("/sdcard/a.xlsx", { header: ["a"] });
// @ts-expect-error autoFilter is true or a range
host.xlsx.write("/sdcard/o.xlsx", [[1]], { autoFilter: false });
const xlsxCancelled: boolean = xlsxJob.cancel();
const xlsxBook: RuntimeXlsx.Workbook = await host.xlsx.open("/sdcard/a.xlsx");
const xlsxSheet: RuntimeXlsx.Sheet = await xlsxBook.sheet("S");
const xlsxRecalc: RuntimeXlsx.RecalcSummary = await xlsxBook.recalc();
const xlsxSaved: RuntimeXlsx.SheetResult = await xlsxBook.save({ password: null, onProgress: p => p.stage });
const xlsxSetRows: number = await xlsxSheet.setRows(2, [[1, 2]], { style: { fill: "#FFEE00" } });
const xlsxHits: RuntimeXlsx.FindHit[] = await xlsxSheet.find("a", { limit: 5 });
const xlsxRules: RuntimeXlsx.RuleEntry<RuntimeXlsx.ConditionalFormatRule>[] = await xlsxSheet.conditionalFormats();
await xlsxSheet.addConditionalFormat("A1:A9", { type: "cellIs", operator: "gt", value: 3, style: { fill: "#FF0000" } });
void [xlsxConverted.path, xlsxSplit.paths, xlsxRecalc.evaluated, xlsxSaved.path, xlsxSetRows, xlsxHits, xlsxRules];
// @ts-expect-error a workbook in memory has no stream mode
host.xlsx.create({ mode: "stream" });
const xlsxCount: number = await xlsxSheet.eachRow((rows, startRow) => rows.length + startRow > 0);
for await (const chunk of xlsxSheet.eachRow({ batch: 500 })) void [chunk.rows, chunk.startRow];
const xlsxWriter: RuntimeXlsx.Writer = await host.xlsx.createWriter("/sdcard/o.csv");
await xlsxWriter.addRow([1, "a", null]);
const xlsxWritten: RuntimeXlsx.SheetResult = await xlsxWriter.closeAsync({ onProgress: p => p.percent });
const xlsxSession: RuntimeXlsx.SheetViewSession = (await host.xlsx.view("/sdcard/a.xlsx")).on("close", event => event.reason);
const xlsxError: RuntimeXlsx.XlsxError = new host.xlsx.XlsxError("bad", "INVALID_ARGUMENT");
void [xlsxRows, xlsxCancelled, xlsxCount, xlsxWriter.rowCount, xlsxWritten, xlsxSession.isClosed, xlsxError.code];
// @ts-expect-error write takes rows
host.xlsx.write("/sdcard/o.xlsx");
// Contract version 2 (3-Tally Sheet P11.2): a render without an output resolves the image handle of the runtime (D355).
const xlsxFilled: RuntimeXlsx.SheetResult = await host.xlsx.fill("/sdcard/t.xlsx", "/sdcard/o.xlsx", { name: "n" }, { missing: "keep", onProgress: p => p.percent });
const xlsxRendered: RuntimeXlsx.RenderResult | RuntimeXlsx.PagedRenderResult = await host.xlsx.renderImageAsync("/sdcard/a.xlsx", "/sdcard/a.png", { pages: { maxRows: 40 } });
const xlsxImage: ImageHandle = await host.xlsx.renderImage([["a", 1]], { scale: 2 });
const xlsxSheetImage: ImageHandle = await xlsxSheet.renderImage({ range: "A1:B3", gridLines: false });
const xlsxChart: RuntimeXlsx.ChartRef = await xlsxSheet.addChart({ type: "column", categories: "A2:A4", series: [{ values: "B2:B4", color: "#3366CC" }], legend: false });
const xlsxCharts: RuntimeXlsx.ChartInfo[] = await xlsxSheet.chartsAsync();
await xlsxSheet.updateChart(xlsxChart.index, { title: "T", axes: { y: { min: 0 } } });
await xlsxSheet.removeChartAsync(1);
const xlsxWriterChart: RuntimeXlsx.ChartRef = await xlsxWriter.addChart({ type: "line", series: [{ values: "A1:A9" }], smooth: true });
void [xlsxFilled.path, xlsxRendered, xlsxImage.width, xlsxSheetImage.height, xlsxCharts[0]?.supported, xlsxWriterChart.name];
// @ts-expect-error a chart needs its series
xlsxSheet.addChart({ type: "pie" });
// @ts-expect-error fill takes the data
host.xlsx.fill("/sdcard/t.xlsx", "/sdcard/o.xlsx");
