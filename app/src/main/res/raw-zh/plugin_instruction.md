Bun Runtime 让 AutoJs6 使用 Bun 1.4.0 引擎运行 JavaScript 与 TypeScript: 以 `"bun";` 开头的文件在本插件的独立进程中执行, TypeScript 无需编译即可运行, `fetch` 等 Bun 内置 API 可以直接使用. 脚本还可以通过宿主客户端调用经过授权的 AutoJs6 能力.

### 开始使用

1. 确认 AutoJs6 插件中心里本插件已启用.
2. 在 JavaScript 或 TypeScript 文件的第一行单独写上 `"bun";`, 然后在 AutoJs6 中照常运行该文件.
3. 脚本需要使用 AutoJs6 的能力 (例如截图, 文件, 无障碍) 时, 在插件中心打开本插件的设置, 在 "Bun 能力桥" 中开启对应的开关.

### 主要功能

- **Bun 引擎**: 使用官方 Bun 1.4.0 Android 可执行文件, 支持现代 JavaScript, TypeScript 与 Bun 内置 API.
- **AutoJs6 能力**: 通过宿主客户端使用 toast, 图像与截图, 录屏, 文件与存储, 无障碍, 剪贴板等 AutoJs6 能力, 每项能力在 "Bun 能力桥" 中单独授权.
- **独立进程**: 每个脚本在本插件的独立进程中运行, 可以随时停止, 超时自动结束, 出错不影响 AutoJs6.

### 在脚本中使用

第一行的 `"bun";` 表示由本插件执行, TypeScript 文件同样适用:

```js
"bun";

console.log(`Bun ${Bun.version}`, process.platform);
const hash = new Bun.CryptoHasher("sha256").update("AutoJs6").digest("hex");
console.log(hash);
```

使用 AutoJs6 的能力时, 从环境变量给出的路径加载宿主客户端. 调用返回 Promise, 对应能力须已在 "Bun 能力桥" 中开启:

```js
"bun";

const sdk = await import(process.env.AUTOJS6_HOST_CLIENT_MODULE);
const host = await sdk.createHostClient();

console.log(host.capabilities);
await host.toast("Hello from Bun");
```

- Bun 脚本中没有 AutoJs6 的全局函数 (例如 `click()`, `images`); 一律通过 `host` 调用, 可以先用 `host.hasCapability(name)` 检查能力是否可用.
- 本插件不会在设备上安装 npm 依赖. 需要第三方库时, 可以先在电脑上用 `bun build` 把脚本与纯 JavaScript 依赖打包为单个文件.

### 运行要求

- Android 13 或更高版本, AutoJs6 6.8.0 或更高版本; 支持 arm64-v8a 与 x86_64 设备.
- pdf, xlsx, camera 等能力需要 AutoJs6 6.8.1 或更高版本, 部分能力还需要安装提供该功能的插件.
- 截图, 录音, 无障碍等能力除 "Bun 能力桥" 的开关外, 还需要 Android 的相应授权.
- Android 17 及以上, 启用本插件前需要在 "本地网络访问" 提示中为本插件允许附近的设备.

### 常见问题

**脚本中 `host` 的调用被拒绝的原因**

该能力在 "Bun 能力桥" 中没有开启, 或当前 AutoJs6 版本不支持. 开启后从下一次运行起生效.

**能否导入项目中的其他文件**

可以. 脚本位于带 `project.json` 或 `package.json` 的项目中时, 可以用相对路径导入项目内的文件; 单独的脚本文件只传输这一个文件.

**运行出错时的处理**

- 如果 Bun Runtime 未激活或未启用, 请在 AutoJs6 的插件中心授权并启用插件; 如果宿主显示激活操作, 请执行激活.
- 官方插件需要 Android 13 (API 33) 或更高版本. Android 9 至 12L 无法运行; 降低清单中的版本要求不会使运行时兼容.
- `TIMEOUT`: Bun 执行超时. 请缩短任务, 或在允许范围内调整执行超时时间.
- `OUTPUT_LIMIT`: Bun 输出超过设定的字节上限. 请减少 stdout 和 stderr 输出后重新运行脚本.
- `RUNTIME_UNAVAILABLE`: Bun Runtime 不可用. 请检查设备兼容性; 如插件文件不完整, 请重新安装插件.

宿主客户端的全部能力见 [AutoJs6 文档 > 运行时 API (Runtime APIs)](https://supermonster003.github.io/AutoJs6-Documentation/#/runtimeApis), 其他信息见 [项目主页](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime).
