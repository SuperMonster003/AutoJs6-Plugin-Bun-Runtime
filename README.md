<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <img src="https://bun.sh/logo.svg" alt="Bun Runtime" border="0" width="128" />
  </p>

  <p>在隔离的 Android 进程中使用独立 Bun 引擎运行 JavaScript 和 TypeScript</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=534BAE&label=License"/></a>
  </p>
</div>

******

### 语言

******

当前 README.md 支持以下语言:

- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-en.md)
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ar.md)
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-es.md)
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-fr.md)
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ja.md)
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ru.md)
- 简体中文 [zh-Hans] # 当前
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-TW.md)

******

### 简介

******

Bun Runtime 是 AutoJs6 的独立插件, 为 AutoJs6 增加一个可选的现代脚本引擎: [Bun](https://bun.sh/). 安装并启用后, 只要在 JavaScript 或 TypeScript 文件的第一行写上 `"bun";`, 这个文件就会交给真正的 Bun 1.4.0 引擎执行, 而不再使用 AutoJs6 内置的 Rhino 引擎. 现代 JavaScript 语法, TypeScript 以及 `fetch` 等 Bun 内置 API 因此可以直接在 Android 设备上使用.

插件的工作方式很简单: AutoJs6 把脚本内容发给插件, 插件在自己的独立进程中启动官方 Bun Android 可执行文件运行脚本, 并把输出和运行结果实时传回 AutoJs6 控制台. 这是货真价实的 Bun, 不是 Rhino 或 Node.js 的别名或模拟层. 在 Android 17 及以上, 在 AutoJs6 插件中心开启此插件前需允许访问附近的设备. 也可在此插件的设置页面中管理本地网络权限. 未获授权时插件保持关闭, 自动启动将静默跳过. 此权限属于插件自身, 与 AutoJs6 的授权相互独立.

******

### 安装和使用

******

1. 准备环境: 在 Android 13 (API 33) 或更高版本系统上, 安装 AutoJs6 build 5278 (6.8.0) 或更高版本.
2. 安装插件: 从 [Releases](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases) 下载并安装与设备匹配的 APK. 大多数手机和平板选择 `arm64-v8a`, 模拟器或 x86_64 设备选择 `x86_64`, 不确定时选择 `universal` (体积稍大, 两类设备均可用).
3. 启用插件: 打开 AutoJs6 的插件中心并启用 Bun Runtime. 如果新安装的插件显示为停止状态, 点击宿主提供的 `激活` 操作即可.
4. 运行脚本: 在 JavaScript 或 TypeScript 文件的第一行单独写上 `"bun";` (含引号和分号), 然后像平常一样在 AutoJs6 中运行这个文件.

> 项目文件需要宿主协商工作区归档: 此时 project.json/package.json 目录内的脚本可以使用相对导入, 否则仅传输单个源码快照. 不自动安装依赖 (--no-install).

******

### 快速开始

******

把下面的内容保存为脚本文件并运行, 即可确认 Bun 引擎已接管执行:

```javascript
"bun";

console.log(`Bun ${Bun.version}`);
console.log(process.platform);
```

如果一切正常, 输出第一行为 `Bun 1.4.0`, 第二行为 `android`.

TypeScript 文件同样可以直接运行, 无需预先编译或额外配置:

```typescript
"bun";

type Greeting = { name: string };
const greeting: Greeting = { name: "AutoJs6" };
console.log(`Hello, ${greeting.name} from Bun ${Bun.version}`);
```

更多带注释, 可直接复制运行的示例见 [samples/](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/tree/master/samples), 涵盖网络请求, 私有工作目录文件读写, stdout/stderr 和 TypeScript 类型. 所有示例均遵守当前单源码与 `--no-install` 边界.

******

### 功能

******

- 真正的 Bun 引擎: 脚本由官方 Bun 1.4.0 Android 可执行文件直接执行, 不做转译, 也不转交给 AutoJs6 的其他引擎.
- TypeScript 开箱即用: TS 文件无需编译和额外配置即可直接运行, 现代 JavaScript 语法, 单文件内的 ESM 语法以及固定 Android 构建中提供的 Bun API 均可使用.
- 运行过程一目了然: `console.log` 等输出实时回传 AutoJs6 控制台, 运行结束后报告退出状态, 耗时以及是否超时或被取消.
- 稳定且可控: 每个脚本在隔离的插件进程中运行, 可随时取消, 超时自动终止, 即使脚本异常也不影响 AutoJs6 自身.
- 引擎来源可验证: 内置 Bun 可执行文件与官方发布逐字节对应, tag, commit, 大小, SHA-256 和 ELF 属性在构建和 CI 中强制校验.
- 完整的多语言交付: 插件资料, 插件中心说明, README 和更新日志覆盖 10 种语言, 全部由同一套经过校验的文案源自动生成.
- 宿主客户端支持完整 OpenCC 转换及常用图像 API, 包含像素读取, 编解码, 变换, 找色与按执行回收的图像句柄; 宿主图片文件访问采用独立授权且默认关闭.
- Bun 支持独立授权的屏幕截图, Android 录屏权限申请, 超时/取消清理和重新申请.
- Bun screenRecorder 支持 H.264 MP4 录屏, 可选麦克风/应用播放/混合 AAC 音轨及录制期间截图, 包含独立音频授权和取消清理.
- Bun 无障碍, 应用操作与剪贴板 API 对齐 Node.js 对应接口, 支持独立授权和打包应用.
- Bun 文件与持久化存储 API, 支持独立授权的宿主文件读写及 Node.js 存储互通.
- Node.js Worker 与 Bun 的 database/sqlite API, 支持参数化查询, 事务和数据库持久化.
- Bun 与 Node.js Worker 的传感器采样及订阅 API, 支持取消和监听器自动释放.
- Bun, Node.js 及 Worker 的宿主 Shell API, 支持流式输入输出, Shizuku 授权与进程清理.

******

### 当前限制

******

- 项目文件需要宿主协商工作区归档: 此时 project.json/package.json 目录内的脚本可以使用相对导入, 否则仅传输单个源码快照. 不自动安装依赖 (--no-install).
- 不注入 Rhino 全局. 已记录的文本, 图像, 截图/录屏, UI/Compose, WebView 和自动化宿主 API 通过显式 SDK 使用. 未列出的 API 和任意 Java 对象仍不支持.
- 没有 Java bridge: Bun 脚本无法直接访问 AutoJs6 进程中的 Java 类或对象.
- 不承诺完整的 Bun 工具链: `bunx`, 设备端生成可执行文件, 运行时 C 编译和任意 native addon 均不在支持范围内.
- 不是安全沙箱: Bun 脚本以受信任代码身份在插件进程中运行, 可以使用授予插件的权限, 请只运行你信任的脚本.

******

### 常见问题

******

#### 为什么在 Bun 脚本里用不了 `click()`, `toast()` 这些 AutoJs6 函数?

显式导入 `process.env.AUTOJS6_HOST_CLIENT_MODULE`, 并等待 `createHostClient()`. 配套宿主 build 5572 和 Bun Runtime 0.3.0 提供 `host.app`, `host.accessibility`, `host.clipboard`. 在插件中心开启各自独立授权, 手势还需 `accessibility.gesture`. 打包项目声明相同授权. Android 无障碍服务授权和剪贴板前台访问限制仍适用. 完整接口及限制参阅 [宿主 API](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/host-api.md). Bun 文件与持久化存储 API, 支持独立授权的宿主文件读写及 Node.js 存储互通. (`host.files`, `host.storage`, `host.storages`; `files.control`, `storage.control`.)

#### 可以使用 npm 包吗?

不能在设备上安装. 插件固定以 `--no-install` 方式运行, 不会下载任何依赖. 如果确实需要第三方库, 可以先在电脑上用 `bun build` 等工具把脚本和纯 JS 依赖打包成单个文件, 再放到设备上运行; 依赖 native addon 的包无法通过这种方式使用.

#### 可以 `import` 项目里的其他文件吗?

项目文件需要宿主协商工作区归档: 此时 project.json/package.json 目录内的脚本可以使用相对导入, 否则仅传输单个源码快照. 不自动安装依赖 (--no-install).

#### 为什么至少需要 Android 13?

Bun 会调用 Linux 的 `close_range` 系统调用 (syscall 436), 而 Android 12L 及更早系统的应用 seccomp 允许清单不包含它, Bun 进程会直接被 `SIGSYS` 信号终止 (已在 API 31 真机复现). Android 13 起系统放行该调用, API 33 和 API 35 真机测试均已通过. 支持更低版本需要为 Bun 打补丁, 相关进展见路线图.

#### 脚本超时或输出超限会发生什么?

单次运行默认限时 60 seconds, 超时后 Bun 进程会被终止并在结果中标记超时. stdout 和 stderr 合并输出超过 8 MiB 时, 运行会以输出超限错误结束, 而不是静默截断. 遇到这两种情况, 请拆分任务或减少打印量.

#### 支持 16 KB page size 设备吗?

16 KB: ELF 与 APK 对齐检查通过. Samsung SM-A566B 真机 (Android 16 / API 36, PAGE_SIZE=16384) 上, 使用官方 Bun 的 v0.2.1 开发版 arm64-only APK 已在无翻译条件下两轮通过全部 8 项 Binder 测试. 此前 x86_64 AVD 上的 ARM64 结果仍仅属于翻译路径; 原生 x86_64 连最小脚本也会以 exit code 134 中止. 这是指定设备和开发版的证据, 不等于已发布 Release APK 验收或普遍支持 16 KB.

#### 应该安装哪个 APK?

绝大多数手机和平板使用 `arm64-v8a`. 模拟器或 x86_64 设备使用 baseline `x86_64`. 不确定时安装 `universal`, 它同时包含两种 ABI, 体积稍大但最稳妥.

#### 安装或运行出现问题时如何排查?

请查看[排错指南](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/troubleshooting.md), 从最小脚本开始, 按症状检查激活, Android/ABI/页大小, 超时, 输出超限与导入问题, 并按指南整理问题报告所需信息.

******

### 兼容性

******

- 引擎: 官方 Bun 1.4.0, tag `bun-v1.4.0`, revision `1.4.0+34cbb9a40`, commit [`34cbb9a40b4bd1bd767d134a7065e66c2432a676`](https://github.com/oven-sh/bun/commit/34cbb9a40b4bd1bd767d134a7065e66c2432a676).
- 系统: Android 13 (API 33) 或更高版本, 提供 `arm64-v8a` 和 baseline `x86_64` 官方 64 位可执行文件. Android 9 到 12L (API 28 到 32) 暂不支持, 原因见上方常见问题. API 33 和 API 35 真机测试均已通过.
- 宿主: AutoJs6 build 5278 或更高版本, Bun runtime contract version 1.
- 单次运行上限: 源码最大 16 MiB, stdout 和 stderr 合并输出最大 8 MiB, 默认超时 60 seconds.
- 安装包: 单 ABI APK 体积更小, 较大的 `universal` APK 同时包含两个受支持的 ABI.
- 测试证据: [自动生成的兼容矩阵](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/compatibility/MATRIX.md) 列出各份报告的设备, API, ABI, 页大小和测试结果. 官方, 实验, 翻译执行及失败记录各自保留验证范围, 不扩大已发布的支持范围.

******

### 权限和完整性

******

- 独立锁定的只读监督器负责超时, 取消和输出超限, 也能处理忽略 SIGTERM 的脚本. 它负责回收直接 Bun 子进程, 不是安全沙箱, 也不负责管理任意脱离运行的后代进程.
- 对外导出的激活 (Wake), 信息和运行组件均受 `org.autojs.permission.PLUGIN` 权限保护, AutoJs6 侧仍会执行常规的插件授权检查.
- 脚本快照存放在每次运行专用的私有目录中, Bun 可执行文件从 Android 只读 native library 目录启动, 不会复制到可写存储后再执行.
- 仓库 lock 文件同时记录官方 release archive 和打包进 APK 的 binary, 大小, SHA-256 或 ELF 属性一旦发生偏差, CI 会在构建前拒绝.
- 插件声明网络权限, 因为受信任的 Bun 脚本可能使用 `fetch` 等网络 API. 插件不是沙箱, 请只运行你信任的脚本.

******

### 运行错误与排查

******

提示使用 Android 为插件设置的语言. 底层诊断详情和 Bun 输出可能仍为英文.

- 如果 Bun Runtime 未激活或未启用, 请在 AutoJs6 的插件中心授权并启用插件; 如果宿主显示激活操作, 请执行激活.
- 官方插件需要 Android 13 (API 33) 或更高版本. Android 9 至 12L 无法运行; 降低清单中的版本要求不会使运行时兼容.
- `TIMEOUT`: Bun 执行超时. 请缩短任务, 或在允许范围内调整执行超时时间.
- `OUTPUT_LIMIT`: Bun 输出超过设定的字节上限. 请减少 stdout 和 stderr 输出后重新运行脚本.
- `RUNTIME_UNAVAILABLE`: Bun Runtime 不可用. 请检查设备兼容性; 如插件文件不完整, 请重新安装插件.

******

### 插件接口

******

本节面向 AutoJs6 宿主和插件开发者, 普通用户可以跳过. 以下为稳定标识和上限:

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

`BunRuntimeService` 通过 action `org.autojs.plugin.bun.RUNTIME` 和 category `bun` 被发现. 它通过 `ParcelFileDescriptor` 接收源码, 从请求中接收 execution ID, 并在同步 `runScript` 调用保持活动期间执行 `bun run --no-install <source>`. Stdout 和 stderr 仅作为有界分块通过 oneway callback 发送. 返回的 terminal Bundle 和 `finished` event 只包含状态和诊断摘要字段, 从不携带完整输出流, 从而让每次 Binder transaction 保持在大小限制以内. 服务支持显式取消和 runtime prewarming, 并运行在 `:bun_runtime`.

16 KB: ELF 与 APK 对齐检查通过. Samsung SM-A566B 真机 (Android 16 / API 36, PAGE_SIZE=16384) 上, 使用官方 Bun 的 v0.2.1 开发版 arm64-only APK 已在无翻译条件下两轮通过全部 8 项 Binder 测试. 此前 x86_64 AVD 上的 ARM64 结果仍仅属于翻译路径; 原生 x86_64 连最小脚本也会以 exit code 134 中止. 这是指定设备和开发版的证据, 不等于已发布 Release APK 验收或普遍支持 16 KB.

******

### 路线图

******

路线图回答两个问题: 现在能用什么, 接下来做什么. 已勾选条目描述当前版本的实际行为; 未勾选条目 (多文件项目, AutoJs6 能力 bridge, 更广泛的 Android 版本支持, Bun 升级等) 是计划, 不代表当前已支持.

- [查看 ROADMAP.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/ROADMAP.md)

******

### 发行历史

******

#### v0.23.0

_2026/12/05_

- `新增` host.camera 与 AutoJs6 脚本的 camera 模块一致 (需要 3-Prism Camera 1.0.0 或以上与 AutoJs6 6.8.1 或以上): 列出镜头, 拍照, 打开会话后逐帧分析画面并控制闪光灯, 变焦, 曝光与对焦, 结果以 Promise 返回; 每一帧在回调结束后自动回收, 处理不过来时新帧替换旧帧并计入丢帧数; 只需要新增的 camera.control 授权, 逐帧分析与照片都不需要图像授权 (照片用 host.camera.recycle 回收); samples/camera-frames.bun.js 演示逐帧分析与拍照
- `新增` 相机会话关闭时 close 事件给出原因 (script, host, pluginUi, cameraDisconnected, policy, error); 用户在 3-Prism Camera 的界面接管相机 (pluginUi) 时本次执行随之结束, 与 AutoJs6 脚本相同
- `新增` host.video / host.audio 与 AutoJs6 脚本的 video / audio 模块一致 (需要 AutoJs6 6.8.1 或以上, 剪辑与转换等加工另需 3-Slate Studio): 录屏与录音, 媒体信息, 裁剪, 拼接, 变速, 转码, 抽帧, 转 GIF, 混音与字幕等方法及其 Async 形态均以 Promise 返回, 选项中的 onProgress 接收进度, onStop 在录制结束后执行; 需要新增的 mediastudio.control 授权, 录屏另需 screen.capture 与 screen.record 授权, 录制麦克风声音 (含 audio.record) 另需 screen.record.microphone 授权, 录制播放声音另需 screen.capture 与 screen.record.playback 授权
- `新增` host.speech.prepare / prepareAsync / release 与 host.speech.resident 与 AutoJs6 脚本的 speech 模块一致 (需要 AutoJs6 6.8.1 或以上, 以及支持提前加载与常驻唤醒的 3-Macaw Speech): prepare 提前加载语音引擎, 加 keepLoaded 时脚本结束后仍保持加载, release 归还保持加载的引擎; host.speech.resident 读写常驻唤醒词及其动作, 开关常驻唤醒, on('hit') 接收命中; 沿用已有的 speech.control 授权, 结果均以 Promise 返回, 插件或 AutoJs6 不支持时以 FEATURE_UNAVAILABLE 拒绝, host.speech.resident.enabled 此时为 false
- `新增` host.pdf 与 AutoJs6 脚本的 pdf 模块一致 (需要 3-Paper PDF 1.0.0 或以上与 AutoJs6 6.8.1 或以上): 读取信息, 文本, 目录与图片, 搜索, 把页面渲染为图片, 合并 (选项 displayNames 指定每个文件在目录中的标题), 拆分, 提取, 删除, 重排与旋转页面, 由图片, 文本或 HTML 生成 PDF, 加密与解密, 打开文档与查看器等方法及其 Async 形态均以 Promise 返回, 可用 cancel(), 选项中的 signal (AbortSignal) 或 timeoutMs (毫秒) 取消, signal 与 timeoutMs 同时给出时先到者生效, 选项中的 onProgress 接收进度; text 返回 {texts, pages, sources}, outline 返回的目录数组另带 truncated, 目录太大而只返回了前面一部分时为 true, render 默认写入 PNG 文件, encoding 为 'base64' 时返回 Base64, 写文件的结果在 warnings (英文提示) 旁另带 warningCodes, 每条提示对应一个固定代码, 便于按代码显示自己的文字 (需要 3-Paper PDF 1.1.0, 更早的版本为 null); 需要新增的 pdf.control 授权, 用 OCR 识别页面另需 ocr.control 授权
- `新增` host.pdf 新增与 AutoJs6 脚本一致的表单读取与填写 (forms, fillForm), 水印 (watermark), 页眉页脚与页码 (stamp), 添加文本层 (addTextLayer), 压缩 (compress), 修改文档信息 (setInfo) 与目录 (setOutline), 生成可搜索 PDF (makeSearchable) 等方法及其 Async 形态, 打开的文档也可以使用 (需要 3-Paper PDF 1.1.0 或以上, 插件为 1.0.0 时以 UNSUPPORTED 拒绝并提示升级); 这些方法使用 pdf.control 授权, makeSearchable 另需 ocr.control 授权; fillForm 的 values 中名为 signal 或 timeoutMs 的字段按表单字段填写, 不作为取消选项
- `新增` host.pdf 的参数超过 32 KiB 时自动经插件的私有临时文件交给 AutoJs6, 可以写回很长的目录或用长文本生成 PDF, 参数最多约 16 MiB, 超出时报错并写明上限 (需要 AutoJs6 6.8.1 或以上)
- `新增` host.xlsx 与 AutoJs6 脚本的 xlsx 模块一致 (需要 3-Tally Sheet 1.0.0 或以上与 AutoJs6 6.8.1 或以上): 读写 xlsx, xls, csv 与 tsv 表格, 追加行, 转换格式, 合并, 拆分与去重, 加密与解密, 打开工作簿编辑单元格, 样式, 合并单元格, 条件格式与数据有效性, 流式写入大表, 打开表格查看器等方法及其 Async 形态均以 Promise 返回, 可用 cancel() 取消, 选项中的 onProgress 接收进度; sheet.eachRow 可传入回调逐块处理行, 也可用 for await 逐块读取, 日期以 Date 读写; 需要新增的 xlsx.control 授权, 读写文件与查看器都由它覆盖
- `新增` host.xlsx 的工作表与 AutoJs6 脚本一样有 index, rows, cols 与 dimension 实时属性, 每次读取都以 Promise 返回当前数值; 表格查看器会话具有与 AutoJs6 脚本相同的事件成员 (emit, emitSticky, prependListener, listeners, setMaxListeners 等); 流式写入时未等待的调用也按脚本中的顺序执行, 某次发送失败或被 cancel() 取消后只再发出插件尚未接收的行, 不会重复写出
- `新增` host.xlsx 新增与 AutoJs6 脚本一致的模板填充 (fill), 表格转图片 (renderImage, 打开的工作表也可以使用), 工作表图表的添加, 读取, 修改与删除 (addChart, charts, updateChart, removeChart) 以及流式写入时添加图表 (writer.addChart) 等方法及其 Async 形态 (需要 3-Tally Sheet 1.1.0 或以上, 插件为 1.0.x 时以 UNSUPPORTED 拒绝并提示升级); renderImage 不给输出路径时返回与 host.images 相同的图片, 用 host.images.recycle 回收; 这些方法同样只需要 xlsx.control 授权; 使用 3-Tally Sheet 1.1.0 时也可以读写 ods 表格 (流式写入除外)
- `新增` host.xlsx 的 XlsxError 与 AutoJs6 脚本一样在已知时带有 cause, sheet 与 ref 属性; renderImage 超出单张图片的上限而以 LIMIT_EXCEEDED 拒绝时, maxScale 属性给出能放下的最大 scale
- `新增` host.xlsx.fill 方法支持 format 选项参数, 用于指定输出格式 (xlsx, xlsm, xls 或 ods), 优先于输出路径的扩展名
- `优化` 相机分析的拉帧与逐帧回收不计入每次执行 1024 次宿主调用的上限, 长时间分析不会因此中断
- `优化` 录制与加工期间查询进度与结果的调用不计入每次执行 1024 次宿主调用的上限, 长时间录制或加工不会因此中断
- `优化` host.video / host.audio 的 TypeScript 声明 (由 Node.js 插件的声明生成) 逐项对照 3-Slate Studio 的选项: 每个方法的选项, 返回值与时间线 (compose) 的字段都有确切类型, 编辑器能提示并检查; 插件不支持的写法 (frames 的 webp 格式, frame / thumbnail 的 height, toGif 的 dither 字符串) 不再出现在声明中, flip 可取 both; host.video.record 不指定尺寸时按设备的 H.264 编码器能力取默认尺寸
- `优化` host.images.getScreenCaptureOptions 的 TypeScript 声明增加 shared 与 participants 属性 (需要 AutoJs6 6.8.1 或以上), 分别表示本次执行是否与其他脚本, 执行或网页共用屏幕捕获会话, 以及会话当前的参与者数
- `优化` host.speech 的 TypeScript 声明 (由 Node.js 插件的声明生成) 补上 3-Macaw Speech 1.7.0 的新选项与字段 (需要 AutoJs6 6.8.1 或以上): 识别, listen 与 wake 的 thenListen 的 timestamps 选项及结果中带时间的逐字结果 words, wake 的 autoYield (别的应用录音时让出麦克风), host.speech.resident.set 的 autoYield 与 get 返回的 paused / autoYield, 错误码 MICROPHONE_BUSY, 以及功能名 speechTimestamps, speechPause 与 speechAutoYield; 暂停与恢复唤醒只在 AutoJs6 脚本中提供, host.speech 中没有对应成员
- `优化` 在 AutoJs6 6.8.1 或以上生成的打包应用中, host.gallery, host.camera, host.terminal, host.installer, host.plugins.tools 与 host.yolo 不可用 (这些模块只在 AutoJs6 中提供), 表现与 AutoJs6 脚本一致: isAvailable 返回 false, terminal.state 返回 'unavailable', installer.status 返回 {available: false, reason}, installer.authorizer.available 与 plugins.tools.list / providers 返回空数组, 其余方法以 PACKAGED_APP_UNAVAILABLE 拒绝, 与设备上是否安装了对应插件无关
- `优化` 在 AutoJs6 6.8.1 或以上生成的打包应用中, host.video / host.audio 只能录制, host.files.batchRename 只保留历史成员 (加工与改名需要的插件只在 AutoJs6 中使用), 表现与 AutoJs6 脚本一致: video / audio 的 isAvailable 返回 false, cancelAll 返回 0, batchRename.isAvailable 返回 false, history 返回空数组, deleteHistory 返回 false, clearHistory 返回 0, undo 以 UNDO_UNAVAILABLE 拒绝, 其余方法以 PACKAGED_APP_UNAVAILABLE 拒绝, 与设备上是否安装了对应插件无关
- `优化` 插件中心中的使用说明重新编写, 分为开始使用, 主要功能, 在脚本中使用, 运行要求与常见问题五部分
- `优化` 插件中心中的使用说明, README 与 TypeScript 声明 (host-client.d.mts) 注释中的 AutoJs6 文档链接改为 GitHub Pages 上的地址 (supermonster003.github.io/AutoJs6-Documentation)

#### v0.22.0

_2026/11/01_

- `新增` Bun.file 与 node:fs 可以读写共享存储 (如 /sdcard): 插件现在声明 "所有文件访问权限", 需要在系统设置里开启; 脚本报出共享存储的 EACCES / EPERM 时, AutoJs6 提示一次并可跳转到该设置页, 每次执行最多一次, 错误本身不变
- `新增` host 的 util, species, s13n, cvt, fmt, jsox, pinyin 及全局数据函数与 AutoJs6 脚本一致
- `新增` host 的 colors / Color, files, zip, mime, 计时记录器, storages 和 mediainfo 与 AutoJs6 脚本一致; 全局 open, Color, axios, dayjs, pangu, cheerio 和 i18n
- `新增` host 的 app, shell, shizuku 模块与 ShellProcess 与 AutoJs6 脚本一致, 结果以 Promise 返回
- `新增` host 的 autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build 及 notifications 的扩展成员与 AutoJs6 脚本一致, host.global.install() 把全局系统函数与 R 装到 globalThis
- `新增` host 的 device, sensors 和 media 与 AutoJs6 脚本一致
- `新增` host 的 ui, floaty, web, compose, terminal, toast 和 console 与 AutoJs6 脚本一致, 界面在 AutoJs6 中显示; 需要新增的 terminal.control, floaty.control, floaty.raw 和 floaty.touch 授权
- `新增` host 的 automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector 与 events 的按键, 触摸监听与 AutoJs6 脚本一致; 需要新增的 accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control 和 yolo.control 授权
- `新增` host 的 colors.theme, gallery (需要 3-Maple Image), files.batchRename (需要 Batch Rename), speech.speaker, speech.diarize, speech.detectLanguage 和 speech.tag; 需要新增的 theme.control, gallery.control 和 batchrename.control 授权, 默认关闭; 独立签名的打包应用调用不到 3-Maple Image 与 Batch Rename
- `新增` Flow 对象的 await() 和 sync(timeout), 两者都返回 Promise, 写作 await chain.sync(); 超过 timeout (毫秒) 时以 TIMEOUT 错误拒绝, 流程继续运行, 与 AutoJs6 脚本相同
- `修复` terminal 会话的 waitFor 之后紧跟 write 时, 回显很快的输出可能被 waitFor 错过而超时的问题
- `修复` chooseFiles() 之后立即调用 web.cancelFileChooser() 时文件选择器可能没有关闭的问题
- `修复` files.open, files.toFile 和 zip 的相对路径没有按脚本所在目录解析, 找不到脚本旁边的文件的问题
- `修复` shell.exec 执行很快结束的命令时偶尔以 ERR_STREAM_DESTROYED 错误失败的问题
- `修复` WIDTH / HEIGHT 与 setScreenMetrics 的缩放没有使用完整屏幕尺寸的问题
- `优化` 一次请求可携带的宿主授权上限 64 -> 128
- `优化` ocr 的结果带有只读的 extras 对象, 选项声明补全 useOpenCL, mergeLine 等识别选项
- `优化` host.speech.models.list 的类型声明补全 updateAvailable 和 latestVersionCode, 可据此判断已安装的模型有没有新版本 (需要 3-Macaw Speech 1.4.0 或以上)

#### v0.21.0

_2026/10/22_

- `新增` Node.js/Bun/Worker 的 ai.agent 任务控制与事件, 注册脚本上下文和结果回传, 以及打包应用的独立授权

##### 更多发行历史

- [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/app/src/main/assets/doc/CHANGELOG-zh-Hans.md)

******

### 构建和验证

******

验证或 Gradle 打包前必须由 Git LFS 实体化两个固定运行时二进制. 下方是标准本地检查. 构建需要 JDK 17 或更高版本, Node.js 和 Android SDK 36.

```powershell
node tools\bun-runtime\verify-runtime.mjs
node --test tools\bun-runtime\release\release-asset-common.test.mjs
py .python\generate_markdown.py --check
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug :app:assembleDebugAndroidTest :app:lintDebug
```

******

### 本地化和文档生成

******

编辑 JSON 和 Markdown 模板后运行 `py .python/generate_markdown.py`. 不要手工编辑生成的 README, changelog 或 plugin-instruction 文件. `--check` 会在不写入文件的情况下校验语言结构, 版本对齐, 本地化资源, 孤立产物和生成文件漂移.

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

### 许可证

******

插件代码采用 [Mozilla Public License 2.0](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE). 随附的官方 Bun executable 包含 Bun 的 MIT 许可代码, 以 LGPL-2 许可静态链接的 JavaScriptCore 和 WebKit, 以及使用各自许可证的其他第三方组件. 适用的 Release 会公开 license/relinking notice, 并将匹配的对应源码作为与 APK 分离但位于同一 Release 的 assets 发布, 同时提供由自动化技术检查验证的 machine-readable manifest 和 SHA256SUMS. 请查看 [Third-Party Notices](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md) 和固定版本的 Bun [LICENSE.md](https://github.com/oven-sh/bun/blob/bun-v1.4.0/LICENSE.md).

******

### 链接

******

- AutoJs6 项目: https://github.com/SuperMonster003/AutoJs6
- Bun 官方网站: https://bun.sh/
- 固定的 Bun release: https://github.com/oven-sh/bun/releases/tag/bun-v1.4.0
- 第三方声明: https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/16kb.md)
