Bun Runtime lets AutoJs6 run JavaScript and TypeScript with the Bun 1.4.0 engine: files that start with `"bun";` run in this plugin's separate process, TypeScript runs without compiling, and Bun built-in APIs such as `fetch` work directly. Scripts can also call authorized AutoJs6 capabilities through the host client.

### Getting started

1. Make sure this plugin is enabled in the AutoJs6 Plugin Center.
2. Write `"bun";` alone on the first line of a JavaScript or TypeScript file, then run the file in AutoJs6 as usual.
3. When a script needs AutoJs6 capabilities (such as screen capture, files or accessibility), open this plugin's settings in the Plugin Center and turn on the matching switches under "Bun capability bridge".

### Main features

- **Bun engine**: the official Bun 1.4.0 Android executable, with modern JavaScript, TypeScript and the Bun built-in APIs.
- **AutoJs6 capabilities**: use toast, images and screen capture, screen recording, files and storage, accessibility, clipboard and other AutoJs6 capabilities through the host client; each capability is authorized separately under "Bun capability bridge".
- **Separate process**: every script runs in this plugin's own process, can be stopped at any time, ends automatically on timeout, and errors do not affect AutoJs6.

### Using it in scripts

The `"bun";` on the first line makes this plugin run the file; it works the same for TypeScript files:

```js
"bun";

console.log(`Bun ${Bun.version}`, process.platform);
const hash = new Bun.CryptoHasher("sha256").update("AutoJs6").digest("hex");
console.log(hash);
```

To use AutoJs6 capabilities, load the host client from the path given by the environment variable. Calls return Promises, and the capability must be turned on under "Bun capability bridge":

```js
"bun";

const sdk = await import(process.env.AUTOJS6_HOST_CLIENT_MODULE);
const host = await sdk.createHostClient();

console.log(host.capabilities);
await host.toast("Hello from Bun");
```

- Bun scripts have no AutoJs6 global functions (such as `click()` or `images`); always call through `host`, and check a capability first with `host.hasCapability(name)` if needed.
- This plugin does not install npm dependencies on the device. For third-party libraries, bundle the script and its pure JavaScript dependencies into a single file with `bun build` on a computer first.

### Requirements

- Android 13 or later and AutoJs6 6.8.0 or later; arm64-v8a and x86_64 devices are supported.
- Capabilities such as pdf, xlsx and camera need AutoJs6 6.8.1 or later, and some also need the plugin that provides the feature.
- Screen capture, audio recording, accessibility and similar capabilities also need the matching Android permission besides their switch under "Bun capability bridge".
- On Android 17 and later, allow nearby devices for this plugin in the "Local network access" prompt before enabling it.

### FAQ

**Why a `host` call is refused in a script**

The capability is not turned on under "Bun capability bridge", or the installed AutoJs6 does not support it. Once turned on, it takes effect from the next run.

**Importing other files of a project**

Possible. When the script is in a project with `project.json` or `package.json`, it can import files of the project with relative paths; a standalone script file is sent alone.

**Handling runtime errors**

- If Bun Runtime is not activated or enabled, open Plugin Center in AutoJs6, authorize and enable the plugin, and use Activate if the host shows it.
- The official plugin requires Android 13 (API 33) or later. Android 9 through 12L cannot run it; lowering the manifest requirement does not make the runtime compatible.
- `TIMEOUT`: Bun execution timed out. Shorten the task or adjust the execution timeout within the allowed limit.
- `OUTPUT_LIMIT`: Bun output exceeded the configured byte limit. Reduce stdout and stderr output, then run the script again.
- `RUNTIME_UNAVAILABLE`: Bun Runtime is unavailable. Check device compatibility and reinstall the plugin if its files are incomplete.

See [AutoJs6 documentation > Runtime APIs](https://supermonster003.github.io/AutoJs6-Documentation/#/runtimeApis) for every capability of the host client, and the [project homepage](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime) for more information.
