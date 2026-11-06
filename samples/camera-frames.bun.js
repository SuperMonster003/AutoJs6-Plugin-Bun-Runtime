"bun";

// Continuous camera frames through the 3-Prism Camera plugin (1.0.0+, host 6.8.1+), then one picture.
// Grant (AutoJs6 Plugin Center, Bun Runtime settings, official section): camera.control, which also recycles every frame
// after its callback returns. The picture is recycled with host.images.recycle, which needs image.process or image.files;
// without either, it is freed when the execution ends.
const sdk = process.env.AUTOJS6_HOST_CLIENT_MODULE;
if (!sdk) throw new Error("Enable the Bun host capability bridge in AutoJs6 Plugin Center");
const { createHostClient } = await import(sdk);
const host = await createHostClient();
const camera = host.camera;
const images = host.images;

const SECONDS = 10;
const RESOLUTION = "640x480";

const available = await camera.isAvailable();
console.log("camera.available=" + available);
if (!available) throw new Error("Install and enable 3-Prism Camera in the Plugin Center first.");
// The first call shows the plugin's permission dialog; AutoJs6 must be in the foreground.
const permitted = await camera.requestPermission();
console.log("camera.permission=" + permitted);
if (!permitted) throw new Error("3-Prism Camera has no camera permission.");

const session = await camera.open({ resolution: RESOLUTION });
session.on("error", error => console.error("camera.error=" + error.code + " " + error.message));
const closed = new Promise(resolve => session.once("close", reason => {
  console.log("camera.close=" + reason);
  resolve(reason);
}));

// The frame is valid only while the callback runs; the client recycles it when the callback returns.
let frames = 0, size = "", first = 0, last = 0;
await session.analyze((frame, meta) => {
  last = Date.now();
  if (frames++ === 0) {
    first = last;
    size = meta.width + "x" + meta.height;
  }
});
await Bun.sleep(SECONDS * 1000);
await session.stopAnalysis();
const fps = frames > 1 ? Math.round((frames - 1) * 10000 / (last - first)) / 10 : 0;
console.log("camera.frames=" + JSON.stringify({ resolution: RESOLUTION, seconds: SECONDS, frames, fps, dropped: session.dropped, size }));

// A picture is the script's to recycle; without an image grant (NOT_GRANTED) it waits for the end of the execution.
const picture = await session.capture();
console.log("camera.capture=" + (picture ? picture.width + "x" + picture.height : "null"));
if (picture) await images.recycle(picture).catch(error => { if (error.code !== "NOT_GRANTED") throw error; });
await session.close();
await closed;
if (frames === 0 || !picture) throw new Error("No frame or no picture.");
console.log("sample.camera-frames=PASS");
