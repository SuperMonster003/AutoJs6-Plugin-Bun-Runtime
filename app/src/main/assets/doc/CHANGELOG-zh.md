******

### 发行历史

******

# v0.23.0

###### 2026/12/05

* `新增` host.camera 与 AutoJs6 脚本的 camera 模块一致 (需要 3-Prism Camera 1.0.0 或以上与 AutoJs6 6.8.1 或以上): 列出镜头, 拍照, 打开会话后逐帧分析画面并控制闪光灯, 变焦, 曝光与对焦, 结果以 Promise 返回; 每一帧在回调结束后自动回收, 处理不过来时新帧替换旧帧并计入丢帧数; 只需要新增的 camera.control 授权, 逐帧分析与照片都不需要图像授权 (照片用 host.camera.recycle 回收); samples/camera-frames.bun.js 演示逐帧分析与拍照
* `新增` 相机会话关闭时 close 事件给出原因 (script, host, pluginUi, cameraDisconnected, policy, error); 用户在 3-Prism Camera 的界面接管相机 (pluginUi) 时本次执行随之结束, 与 AutoJs6 脚本相同
* `新增` host.video / host.audio 与 AutoJs6 脚本的 video / audio 模块一致 (需要 AutoJs6 6.8.1 或以上, 剪辑与转换等加工另需 3-Slate Studio): 录屏与录音, 媒体信息, 裁剪, 拼接, 变速, 转码, 抽帧, 转 GIF, 混音与字幕等方法及其 Async 形态均以 Promise 返回, 选项中的 onProgress 接收进度, onStop 在录制结束后执行; 需要新增的 mediastudio.control 授权, 录屏另需 screen.capture 与 screen.record 授权, 录制麦克风声音 (含 audio.record) 另需 screen.record.microphone 授权, 录制播放声音另需 screen.capture 与 screen.record.playback 授权
* `新增` host.speech.prepare / prepareAsync / release 与 host.speech.resident 与 AutoJs6 脚本的 speech 模块一致 (需要 AutoJs6 6.8.1 或以上, 以及支持提前加载与常驻唤醒的 3-Macaw Speech): prepare 提前加载语音引擎, 加 keepLoaded 时脚本结束后仍保持加载, release 归还保持加载的引擎; host.speech.resident 读写常驻唤醒词及其动作, 开关常驻唤醒, on('hit') 接收命中; 沿用已有的 speech.control 授权, 结果均以 Promise 返回, 插件或 AutoJs6 不支持时以 FEATURE_UNAVAILABLE 拒绝, host.speech.resident.enabled 此时为 false
* `新增` host.pdf 与 AutoJs6 脚本的 pdf 模块一致 (需要 3-Paper PDF 1.0.0 或以上与 AutoJs6 6.8.1 或以上): 读取信息, 文本, 目录与图片, 搜索, 把页面渲染为图片, 合并 (选项 displayNames 指定每个文件在目录中的标题), 拆分, 提取, 删除, 重排与旋转页面, 由图片, 文本或 HTML 生成 PDF, 加密与解密, 打开文档与查看器等方法及其 Async 形态均以 Promise 返回, 可用 cancel(), 选项中的 signal (AbortSignal) 或 timeoutMs (毫秒) 取消, signal 与 timeoutMs 同时给出时先到者生效, 选项中的 onProgress 接收进度; text 返回 {texts, pages, sources}, outline 返回的目录数组另带 truncated, 目录太大而只返回了前面一部分时为 true, render 默认写入 PNG 文件, encoding 为 'base64' 时返回 Base64, 写文件的结果在 warnings (英文提示) 旁另带 warningCodes, 每条提示对应一个固定代码, 便于按代码显示自己的文字 (需要 3-Paper PDF 1.1.0, 更早的版本为 null); 需要新增的 pdf.control 授权, 用 OCR 识别页面另需 ocr.control 授权
* `新增` host.pdf 新增与 AutoJs6 脚本一致的表单读取与填写 (forms, fillForm), 水印 (watermark), 页眉页脚与页码 (stamp), 添加文本层 (addTextLayer), 压缩 (compress), 修改文档信息 (setInfo) 与目录 (setOutline), 生成可搜索 PDF (makeSearchable) 等方法及其 Async 形态, 打开的文档也可以使用 (需要 3-Paper PDF 1.1.0 或以上, 插件为 1.0.0 时以 UNSUPPORTED 拒绝并提示升级); 这些方法使用 pdf.control 授权, makeSearchable 另需 ocr.control 授权; fillForm 的 values 中名为 signal 或 timeoutMs 的字段按表单字段填写, 不作为取消选项
* `新增` host.pdf 的参数超过 32 KiB 时自动经插件的私有临时文件交给 AutoJs6, 可以写回很长的目录或用长文本生成 PDF, 参数最多约 16 MiB, 超出时报错并写明上限 (需要 AutoJs6 6.8.1 或以上)
* `新增` host.xlsx 与 AutoJs6 脚本的 xlsx 模块一致 (需要 3-Tally Sheet 1.0.0 或以上与 AutoJs6 6.8.1 或以上): 读写 xlsx, xls, csv 与 tsv 表格, 追加行, 转换格式, 合并, 拆分与去重, 加密与解密, 打开工作簿编辑单元格, 样式, 合并单元格, 条件格式与数据有效性, 流式写入大表, 打开表格查看器等方法及其 Async 形态均以 Promise 返回, 可用 cancel() 取消, 选项中的 onProgress 接收进度; sheet.eachRow 可传入回调逐块处理行, 也可用 for await 逐块读取, 日期以 Date 读写; 需要新增的 xlsx.control 授权, 读写文件与查看器都由它覆盖
* `新增` host.xlsx 的工作表与 AutoJs6 脚本一样有 index, rows, cols 与 dimension 实时属性, 每次读取都以 Promise 返回当前数值; 表格查看器会话具有与 AutoJs6 脚本相同的事件成员 (emit, emitSticky, prependListener, listeners, setMaxListeners 等); 流式写入时未等待的调用也按脚本中的顺序执行, 某次发送失败或被 cancel() 取消后只再发出插件尚未接收的行, 不会重复写出
* `新增` host.xlsx 新增与 AutoJs6 脚本一致的模板填充 (fill), 表格转图片 (renderImage, 打开的工作表也可以使用), 工作表图表的添加, 读取, 修改与删除 (addChart, charts, updateChart, removeChart) 以及流式写入时添加图表 (writer.addChart) 等方法及其 Async 形态 (需要 3-Tally Sheet 1.1.0 或以上, 插件为 1.0.x 时以 UNSUPPORTED 拒绝并提示升级); renderImage 不给输出路径时返回与 host.images 相同的图片, 用 host.images.recycle 回收; 这些方法同样只需要 xlsx.control 授权; 使用 3-Tally Sheet 1.1.0 时也可以读写 ods 表格 (流式写入除外)
* `新增` host.xlsx 的 XlsxError 与 AutoJs6 脚本一样在已知时带有 cause, sheet 与 ref 属性; renderImage 超出单张图片的上限而以 LIMIT_EXCEEDED 拒绝时, maxScale 属性给出能放下的最大 scale
* `新增` host.xlsx.fill 方法支持 format 选项参数, 用于指定输出格式 (xlsx, xlsm, xls 或 ods), 优先于输出路径的扩展名
* `优化` 相机分析的拉帧与逐帧回收不计入每次执行 1024 次宿主调用的上限, 长时间分析不会因此中断
* `优化` 录制与加工期间查询进度与结果的调用不计入每次执行 1024 次宿主调用的上限, 长时间录制或加工不会因此中断
* `优化` host.video / host.audio 的 TypeScript 声明 (由 Node.js 插件的声明生成) 逐项对照 3-Slate Studio 的选项: 每个方法的选项, 返回值与时间线 (compose) 的字段都有确切类型, 编辑器能提示并检查; 插件不支持的写法 (frames 的 webp 格式, frame / thumbnail 的 height, toGif 的 dither 字符串) 不再出现在声明中, flip 可取 both; host.video.record 不指定尺寸时按设备的 H.264 编码器能力取默认尺寸
* `优化` host.images.getScreenCaptureOptions 的 TypeScript 声明增加 shared 与 participants 属性 (需要 AutoJs6 6.8.1 或以上), 分别表示本次执行是否与其他脚本, 执行或网页共用屏幕捕获会话, 以及会话当前的参与者数
* `优化` host.speech 的 TypeScript 声明 (由 Node.js 插件的声明生成) 补上 3-Macaw Speech 1.7.0 的新选项与字段 (需要 AutoJs6 6.8.1 或以上): 识别, listen 与 wake 的 thenListen 的 timestamps 选项及结果中带时间的逐字结果 words, wake 的 autoYield (别的应用录音时让出麦克风), host.speech.resident.set 的 autoYield 与 get 返回的 paused / autoYield, 错误码 MICROPHONE_BUSY, 以及功能名 speechTimestamps, speechPause 与 speechAutoYield; 暂停与恢复唤醒只在 AutoJs6 脚本中提供, host.speech 中没有对应成员
* `优化` 在 AutoJs6 6.8.1 或以上生成的打包应用中, host.gallery, host.camera, host.terminal, host.installer, host.plugins.tools 与 host.yolo 不可用 (这些模块只在 AutoJs6 中提供), 表现与 AutoJs6 脚本一致: isAvailable 返回 false, terminal.state 返回 'unavailable', installer.status 返回 {available: false, reason}, installer.authorizer.available 与 plugins.tools.list / providers 返回空数组, 其余方法以 PACKAGED_APP_UNAVAILABLE 拒绝, 与设备上是否安装了对应插件无关
* `优化` 在 AutoJs6 6.8.1 或以上生成的打包应用中, host.video / host.audio 只能录制, host.files.batchRename 只保留历史成员 (加工与改名需要的插件只在 AutoJs6 中使用), 表现与 AutoJs6 脚本一致: video / audio 的 isAvailable 返回 false, cancelAll 返回 0, batchRename.isAvailable 返回 false, history 返回空数组, deleteHistory 返回 false, clearHistory 返回 0, undo 以 UNDO_UNAVAILABLE 拒绝, 其余方法以 PACKAGED_APP_UNAVAILABLE 拒绝, 与设备上是否安装了对应插件无关
* `优化` 插件中心中的使用说明重新编写, 分为开始使用, 主要功能, 在脚本中使用, 运行要求与常见问题五部分
* `优化` 插件中心中的使用说明, README 与 TypeScript 声明 (host-client.d.mts) 注释中的 AutoJs6 文档链接改为 GitHub Pages 上的地址 (supermonster003.github.io/AutoJs6-Documentation)

# v0.22.0

###### 2026/11/01

* `新增` Bun.file 与 node:fs 可以读写共享存储 (如 /sdcard): 插件现在声明 "所有文件访问权限", 需要在系统设置里开启; 脚本报出共享存储的 EACCES / EPERM 时, AutoJs6 提示一次并可跳转到该设置页, 每次执行最多一次, 错误本身不变
* `新增` host 的 util, species, s13n, cvt, fmt, jsox, pinyin 及全局数据函数与 AutoJs6 脚本一致
* `新增` host 的 colors / Color, files, zip, mime, 计时记录器, storages 和 mediainfo 与 AutoJs6 脚本一致; 全局 open, Color, axios, dayjs, pangu, cheerio 和 i18n
* `新增` host 的 app, shell, shizuku 模块与 ShellProcess 与 AutoJs6 脚本一致, 结果以 Promise 返回
* `新增` host 的 autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build 及 notifications 的扩展成员与 AutoJs6 脚本一致, host.global.install() 把全局系统函数与 R 装到 globalThis
* `新增` host 的 device, sensors 和 media 与 AutoJs6 脚本一致
* `新增` host 的 ui, floaty, web, compose, terminal, toast 和 console 与 AutoJs6 脚本一致, 界面在 AutoJs6 中显示; 需要新增的 terminal.control, floaty.control, floaty.raw 和 floaty.touch 授权
* `新增` host 的 automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector 与 events 的按键, 触摸监听与 AutoJs6 脚本一致; 需要新增的 accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control 和 yolo.control 授权
* `新增` host 的 colors.theme, gallery (需要 3-Maple Image), files.batchRename (需要 Batch Rename), speech.speaker, speech.diarize, speech.detectLanguage 和 speech.tag; 需要新增的 theme.control, gallery.control 和 batchrename.control 授权, 默认关闭; 独立签名的打包应用调用不到 3-Maple Image 与 Batch Rename
* `新增` Flow 对象的 await() 和 sync(timeout), 两者都返回 Promise, 写作 await chain.sync(); 超过 timeout (毫秒) 时以 TIMEOUT 错误拒绝, 流程继续运行, 与 AutoJs6 脚本相同
* `修复` terminal 会话的 waitFor 之后紧跟 write 时, 回显很快的输出可能被 waitFor 错过而超时的问题
* `修复` chooseFiles() 之后立即调用 web.cancelFileChooser() 时文件选择器可能没有关闭的问题
* `修复` files.open, files.toFile 和 zip 的相对路径没有按脚本所在目录解析, 找不到脚本旁边的文件的问题
* `修复` shell.exec 执行很快结束的命令时偶尔以 ERR_STREAM_DESTROYED 错误失败的问题
* `修复` WIDTH / HEIGHT 与 setScreenMetrics 的缩放没有使用完整屏幕尺寸的问题
* `优化` 一次请求可携带的宿主授权上限 64 -> 128
* `优化` ocr 的结果带有只读的 extras 对象, 选项声明补全 useOpenCL, mergeLine 等识别选项
* `优化` host.speech.models.list 的类型声明补全 updateAvailable 和 latestVersionCode, 可据此判断已安装的模型有没有新版本 (需要 3-Macaw Speech 1.4.0 或以上)

# v0.21.0

###### 2026/10/22

* `新增` Node.js/Bun/Worker 的 ai.agent 任务控制与事件, 注册脚本上下文和结果回传, 以及打包应用的独立授权

# v0.20.0

###### 2026/10/22

* `新增` Node.js, Bun 和 Worker 的 AI 文本生成, 流式结果, 模型目录与持久会话, 支持取消及 3-Stone AI 对打包应用的逐应用授权

# v0.19.0

###### 2026/10/21

* `新增` Node.js, Bun 与 Worker 的 Flow within/scope 范围继承, 罗盘导航和结果投影, 以及 press/swipe/gesture/gestures 手势重载

# v0.18.0

###### 2026/10/21

* `新增` Node.js, Bun 及 Worker 的 Flow 高级点击, 滚动, 输入, 列表采集与真实事件等待, 支持监听就绪, 快照校验和取消
* `修复` Bun 界面事件等待阻塞其他宿主调用并导致 Flow 异步验证超时的问题

# v0.17.0

###### 2026/10/21

* `新增` Node.js, Bun 及 Worker 的 flow 异步链与条件/稳定性等待, 支持分支取消, 单步骤重试及宿主界面快照

# v0.16.0

###### 2026/10/21

* `新增` Bun mail.control: 邮件账户连接, 邮件操作, 附件与邮箱监听, 支持取消及 Worker 退出清理
* `修复` Bun 能力名称类型遗漏 tts.control, speech.control 和 epub.control 的问题

# v0.15.0

###### 2026/10/21

* `新增` Bun: EPUB 书籍读取, 资源导出, 搜索及带事件的阅读器会话

# v0.14.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的 speech 语音识别与模型管理接口, 支持 WAV/PCM, 听写与唤醒会话, 模型安装/导入, 语音合成和取消清理

# v0.13.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的文字转语音接口, 支持引擎与音色查询, 朗读, 静音任务, 音频文件合成和任务事件

# v0.12.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的 Java 回调代理, 子类生成和 JAR/DEX 加载, 支持 Promise 返回值, 父类调用及执行结束清理

# v0.11.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的 Java/Android 对象互操作, 支持公开构造器和成员, 数组, 精确 long 值, 显式重载及应用 Context 句柄

# v0.10.0

###### 2026/10/19

* `新增` Node.js/Bun 的 Android 对象辅助接口及 Worker 封装, 支持 Paint, ColorStateList, 主题色和 FileProvider URI
* `新增` Node.js/Bun 的持久日历与 IntentTask API, 支持每日, 每周, 每月, 每年, 一次性, 倒计时和广播任务

# v0.9.0

###### 2026/10/19

* `新增` Bun 与 Node.js Worker 的设备控制和对话框 API, 支持亮度, 音量和独立窗口清理

# v0.8.0

###### 2026/10/19

* `新增` Bun 与 Node.js Worker 的宿主事件和通知 API, 支持独立订阅与通知清理

# v0.7.0

###### 2026/10/19

* `新增` Bun, Node.js 及 Worker 的宿主 Shell API, 支持流式输入输出, Shizuku 授权与进程清理

# v0.6.0

###### 2026/10/19

* `新增` Bun 与 Node.js Worker 的传感器采样及订阅 API, 支持取消和监听器自动释放

# v0.5.0

###### 2026/10/19

* `新增` Node.js Worker 与 Bun 的 database/sqlite API, 支持参数化查询, 事务和数据库持久化

# v0.4.0

###### 2026/10/19

* `新增` Bun 文件与持久化存储 API, 支持独立授权的宿主文件读写及 Node.js 存储互通

# v0.3.0

###### 2026/10/19

* `新增` Bun 无障碍, 应用操作与剪贴板 API 对齐 Node.js 对应接口, 支持独立授权和打包应用

# v0.2.14

###### 2026/10/18

* `新增` Node.js/Bun 的 WebView 屏幕共享适配, 前台服务后台录音及原生后台摄像头录像, 包括 Node Worker 封装

# v0.2.13

###### 2026/10/18

* `新增` WebView getUserMedia/MediaRecorder 流式音视频, 支持等待网页 Promise, 显式申请 Android 媒体权限及 Worker 生命周期管理

# v0.2.12

###### 2026/10/18

* `新增` Bun: WebView 视频拍摄与前台 AAC/M4A 录音, 支持媒体参数, 可配置选择等待时限和临时文件清理

# v0.2.11

###### 2026/10/18

* `新增` Bun: WebView 完整照片拍摄, 保存和目录选择, 文档字节读取, blob/data 分块下载及所选位置输出
* `新增` Bun 项目的 timeoutMs 执行期限配置, 适用于等待拍照或文件操作的脚本及打包应用

# v0.2.10

###### 2026/10/18

* `新增` Bun: WebView HTTP(S) 下载, 系统文件选择及异步 WebViewClient/WebChromeClient 回调, 支持原生导航和资源规则

# v0.2.9

###### 2026/10/18

* `新增` Bun: WebView 页面加载与 JavaScript 返回值, Drawer 侧栏, Toolbar 导航与菜单, ViewPager 页面及异步原生事件

# v0.2.8

###### 2026/10/18

* `新增` Bun 支持常用 XML 表单与布局组件及原生 View 异步属性代理, 包含顺序赋值, 错误恢复

# v0.2.7

###### 2026/10/18

* `新增` Bun 支持执行所属 View 句柄, 异步 AndroidView 工厂与 XML Compose 容器挂载, 同步支持打包应用
* `新增` Bun Runtime 支持独立签名的 Bun 项目, 使用显式宿主能力声明及配套 Runtime Kit 实现 Compose 互操作

# v0.2.6

###### 2026/10/18

* `新增` 显式宿主 API 客户端, 提供 Pinyin/Pinyin4j, 实时坐标换算与控制台控制, 附 TypeScript 声明及独立能力授权 (需要配套 AutoJs6 宿主)
* `新增` 宿主客户端支持完整 OpenCC 转换及常用图像 API, 包含像素读取, 编解码, 变换, 找色与按执行回收的图像句柄; 宿主图片文件访问采用独立授权且默认关闭
* `新增` Bun 支持独立授权的屏幕截图, Android 录屏权限申请, 超时/取消清理和重新申请
* `新增` Bun screenRecorder 支持 H.264 MP4 录屏, 可选麦克风/应用播放/混合 AAC 音轨及录制期间截图, 包含独立音频授权和取消清理
* `新增` Bun images 支持高级滤镜, 颜色空间转换, 多点找色, 圆检测, 相似度指标及 URL 载入
* `新增` Bun images 支持 SIFT/ORB 特征提取与匹配, 返回场景坐标和 ObjectFrame 几何信息, 并管理执行内的 Mat/特征句柄
* `新增` Bun images 支持 PNG 量化和压缩, 提供质量/内存度量, 二进制结果及文件描述符输出
* `新增` Bun UI 与 Compose 支持原生布局, 数据组件, 响应式状态及窗口事件, 提供独立授权与窗口自动清理
* `修复` 坐标客户端将显式 undefined 首参数误作无参尺寸查询或零坐标的问题
* `优化` 插件中心图标采用统一工作台调整后的尺寸, 位置, 亮暗图稿与圆形底色, 保留可重建原稿和参数
* `优化` Android 系统应用信息图标与图标工作台共用图稿和亮暗底色, 保留插件中心透明图稿及现有启动器选项

# v0.2.5

###### 2026/09/20

* `提示` 正式插件仍要求 Android 13 (API 33) 或更高版本
* `修复` AGP 9.1 构建时的 SDK XML v4 解析警告, 以及 JVM 单元测试误触发 APK 原生库对齐检查的问题 (共享构建插件 1.8.3)
* `优化` 补充 v0.2.4 在 Android 13/15 上的全新安装, 覆盖升级及动态宿主能力验证记录 (本轮未验证 16 KiB 设备, 运行时自 v0.2.2 起未变)

# v0.2.4

###### 2026/09/16

* `新增` 动态宿主能力桥, 支持经授权调用 ui.toast/device.info, 每次运行最多 1024 次调用及 4 路并发, 请求/结果上限为 64/256 KiB, 单次超时 10 s (需要配套宿主, 通过 AUTOJS6_HOST_BRIDGE_SOCKET 访问)
* `优化` Android 17 本地网络授权移至插件中心启用流程及插件设置, 移除启动器授权页面 (未授权时保持关闭并跳过自动启动)
* `优化` 补充 v0.2.3 在 Android 13/15/16 上的安装, 升级及宿主信息快照验证记录, 包含 ARM64 16 KiB 真机 (不扩大正式兼容范围)
* `优化` 适配 Android 17 (SDK 37), 提供插件独立的本地网络权限控制及恢复引导

# v0.2.3

###### 2026/09/16

* `新增` 只读宿主信息快照, 脚本可通过 AUTOJS6_HOST_INFO_FILE 读取经核实的宿主, 插件及运行信息 (需要宿主授权, AUTOJS6_ 前缀保留给插件使用)
* `优化` 补充 v0.2.2 在 Android 13/15 上的全新安装及覆盖升级验证记录 (不扩大正式兼容范围)
* `优化` 补充 x86_64 Android 13 环境的多文件项目示例及宿主联调记录, 包含相对导入, JSON 导入及 TypeScript (配套宿主当时尚未发布)
* `优化` 补充 v0.2.2 在 Samsung SM-A566B (Android 16, ARM64 16 KiB) 上的发行安装包验证记录
* `优化` 补充 ARM64 Android 13 及 Android 16 16 KiB 真机的多文件项目联调记录 (使用本地构建的宿主)
* `优化` 补充宿主信息快照及授权撤销的真机验证记录, 覆盖单文件和多文件项目 (参阅 docs/compatibility/2026-09-16-m7-host-info-snapshot)

# v0.2.2

###### 2026/09/15

* `新增` 支持通过工作区归档运行多文件项目, 包含相对路径导入, 最多 16384 个条目, 总大小 64 MiB, 单文件 16 MiB, 拒绝越界路径及重复文件 (需要配套宿主, 当时尚未发布)
* `修复` Windows GNU tar 下发行校验器无法准确读取源码归档成员的问题
* `修复` 实验运行时 watch 重载在 close_range 失败时泄漏文件描述符的问题, 保留标准输入输出及显式 IPC, 回退配置失败时中止执行 (正式运行时不变)
* `修复` Bun 源码更新后历史 JSC 实验构建无法按原始归档校验的问题, 新构建仍校验当前输入
* `修复` 实验运行时 epoll 等待提前交付已屏蔽信号的问题, 保留调用线程的信号掩码 (正式运行时不变)
* `修复` 实验运行时创建子进程时提前交付 SIGSYS 的问题 (历史十一补丁结果, 异步等待仍有提前交付问题, 完整验证未通过)
* `修复` 运行时启动检查的临时失败被永久缓存的问题, 失败 30 s 后可由后续请求重试, 并补充系统, ABI, 阶段及退出原因诊断
* `修复` 实验运行时屏蔽 SIGSYS 后首次异步创建子进程时崩溃的问题, pidfd 探测改用已有回退路径 (正式运行时不变)
* `修复` 实验版 JavaScriptCore 在 x86_64 16 KiB 环境启动中止的问题 (正式运行时的 4 KiB 限制不变)
* `优化` 补充 TLS 1.2/1.3, 证书校验及 IPv6 的离线回归检查 (不改变正式支持范围)
* `优化` 补充文件监听, DNS, TCP 半关闭及 HTTP 重定向/流读取/取消的离线回归检查
* `优化` JSC 压力诊断支持在失败前保存逐轮数据, 保留原有测试顺序及断言
* `优化` JSC 诊断支持完整采样栈及内联调用者对照, 超出记录上限时注明省略内容
* `优化` 补充 JSC 采样地址映射的对照诊断, 记录实际生效选项及执行层级
* `优化` 补充 JSC 性能分析器重启及清空的诊断用例, 区分目标函数执行与未执行对照
* `优化` 补充 DFG 采样诊断, 记录采样时间, 调用次数及栈帧分布, 样本不足时保留失败结果
* `优化` 补充开发环境磁盘维护指南, 清理构建缓存与已退役模拟器时保留运行时来源, 测试产物和失败记录
* `优化` 锁定十三补丁大页 JSC 实验构建及其来源记录 (独立验证, 不扩大正式支持范围)
* `优化` watch/reload 诊断支持 SIGABRT 只读快照, 保留原有信号处理 (历史 API 28 中止原因尚未确认)
* `优化` 补充 watch/reload 的原生及系统调用回退测试, 记录十二补丁运行时的文件描述符继承泄漏 (相关发布验证尚未通过)
* `优化` 补充十二补丁实验运行时在 Samsung SM-F936U (API 32, ARM64 4 KiB) 上的基础验证记录 (压力及发布验证另行进行)
* `优化` 补充十二补丁实验运行时在 Samsung SM-A566B (API 36, ARM64 16 KiB) 上的基础验证记录 (压力及发布验证另行进行)
* `优化` 补充十二补丁大页 JSC 在 x86_64 4 KiB/模拟 16 KiB 环境的回归记录, 保留首次低内存失败及相同安装包重试结果
* `优化` 锁定十二补丁大页 JSC 实验构建, 校验重复构建一致性并保留历史版本记录
* `优化` 补充待处理 SIGSYS 的子进程创建测试及独立信号跟踪, 记录 ARM64 API 28/31 上的提前交付问题
* `优化` 运行错误摘要支持 10 种语言, 保留稳定错误码及诊断信息, 截断时保留完整 Unicode 字符
* `优化` 自动生成兼容性验证矩阵, 按运行时, 设备及测试范围保留成功, 失败和初步诊断记录, CI 检查文档同步
* `优化` 补充十补丁大页 JSC 在 x86_64 4 KiB/模拟 16 KiB 环境的回归记录 (不代表发布或性能验收)
* `优化` 锁定十补丁大页 JSC 实验构建, 校验重复构建一致性及构建输入
* `优化` 中文排错指南, 提供最小脚本, 常见原因及问题报告说明, 可从各语言 README 访问
* `优化` 补充十补丁实验运行时在 Samsung ARM64 API 32/36 上的基础验证记录, 覆盖 4 KiB/16 KiB (扩展测试及发布验证另行进行)
* `优化` 独立 SIGSYS 测试观察器, 用于定位 API 28 上的 pidfd_open 失败 (仅供诊断)
* `优化` 补充屏蔽 SIGSYS 后异步创建子进程的回归测试, 记录 Sony API 28 上的新用例失败 (不扩大兼容声明)
* `优化` 补充 Samsung ARM64 API 36 16 KiB 环境的文件描述符硬上限验证记录 (不代表发布验收)
* `优化` 更正 Samsung Galaxy Z Fold4 SM-F936U 的测试系统信息为 Android 12L (API 32), 并补充 4 KiB 环境基础验证记录
* `优化` 补充文件描述符软硬上限降低后的回归检查, 覆盖启动及子进程创建的 CLOEXEC 行为
* `优化` 补充 JSC 执行层级, GC, Wasm 及 Worker 的压力测试, 区分 x86_64 原生 4 KiB 与模拟 16 KiB 结果
* `优化` 补充 API 29/32 x86_64 4 KiB 验证记录, 归档工具检查源码, 测试报告及清理记录的一致性
* `优化` 独立包名的实验测试插件, 用于验证锁定的九补丁 Bun 运行时 (不扩大正式支持范围)
* `优化` 补充内部 lchmod/fchmodat2 的离线回归检查, 覆盖权限修改, 符号链接及系统调用回退
* `优化` 补充九补丁实验运行时在 Samsung ARM64 API 36 16 KiB 环境的路径约束验证记录 (完整发布验证尚未完成)
* `优化` 构建阶段校验 64 位原生库的 16 KB 内存页对齐及 Manifest 配置, 并输出校验报告
* `依赖` 升级 autojs6-platform-versions 版本至 1.8.0
* `依赖` 升级 compileSdk 至 37, 以兼容 AutoJs6 6.8.0/5280 的 bun-runtime-api (minSdk 33 及 targetSdk 36 不变)

# v0.2.1

###### 2026/09/10

* `提示` 尚未发布的开发快照; 正式插件仍要求 Android 13 (API 33) 或更高版本
* `修复` 实验运行时在 openat2 不可用时的静态目录服务回退及路径约束问题 (普通文件访问, 正式运行时及 Android 13 最低要求不变)
* `修复` 实验运行时创建子进程时遗漏高编号文件描述符的问题, 回退路径改为枚举实际打开的描述符, 配置不完整时中止执行
* `修复` 实验运行时启动时 CLOEXEC 回退遗漏文件描述符的问题, 保留描述符 0-3, 标记失败时明确退出
* `修复` 脚本超时, 取消或输出超限后进程未完全回收的问题, 通过监督进程强制结束忽略 SIGTERM 的子进程并排空输出
* `修复` 实验 Bun 独立测试工具的终止路径问题, 共享监督进程实现并在终止后关闭输出读取器
* `优化` 补充实验目录服务回退的构建及路径约束验证记录 (新版 ARM64 16 KiB 及完整发布验证尚未完成)
* `优化` 补充 openat2 目录约束的历史失败记录, 确认实验运行时可通过链接读取配置根目录外的文件 (基线 a260ef308, 当时尚未修复)
* `优化` 更正 fchmodat2 源码审计说明, 区分内部回退与 Android 上未导出的公开 lchmod 接口
* `优化` 扩充系统调用回退测试, 区分已执行的回退分支与内核策略阻止的路径 (保留历史失败记录)
* `优化` 补充实验子进程创建修复的重复构建及真机验证记录, 覆盖 ARM64 4 KiB/16 KiB (完整发布验证尚未完成)
* `优化` 补充官方 Bun 配合监督进程在 Samsung ARM64 API 36 16 KiB 环境的开发版验证记录 (最终发行包另行验证)
* `优化` 记录实验运行时在 ARM64 16 KiB 环境降低文件描述符上限后的继承缺陷 (历史失败基线 c240d6c68)
* `优化` 补充降低 RLIMIT_NOFILE 后的对照测试, 记录 ARM64/x86_64 4 KiB 环境的文件描述符继承缺陷 (历史失败基线 c240d6c68)
* `优化` 补充 Windows x64 开发环境的 ARM64 16 KiB 设备指南, 区分软件模拟, 原生设备及远程测试环境
* `优化` 补充文件描述符及 SIGSYS 专项测试与启动修复记录 (正式运行时及最低系统要求不变)
* `优化` 源码分发清单加入监督进程源码, NDK 构建说明及各 ABI 摘要, 并校验归档内容
* `优化` 实验运行时的独立测试 APK 构建及设备运行工具, 支持校验源码和产物摘要并输出诊断报告
* `优化` 补充 ARM64 API 28/31/33/35 上的应用进程及强制终止验证记录 (不代表完整实验运行时验收)
* `优化` 归档 v0.2.0 发行安装包及对应源码的验证记录 (不扩大正式兼容范围)
* `依赖` 升级 autojs6-platform-versions 版本 1.7.3 -> 1.7.4

# v0.2.0

###### 2026/09/08

* `提示` 本版本将最低系统要求从 Android 14 降至 Android 13 (API 33); Android 9 到 12L (API 28 到 32) 仍不受支持, 需等待补丁版 Bun runtime 通过可移植性验证
* `修复` 发行校验器未直接核对 WebKit 归档锁定摘要及未兼容部分 apksigner 证书输出格式的问题
* `修复` 运行时 ABI 识别不准确的问题, 改为按安装内容摘要核对, 并在预热时执行最小脚本检查
* `修复` 官方 x86_64 运行时在大于 4 KiB 内存页环境确定性崩溃的问题, 启动前返回不兼容说明
* `优化` 最低系统要求由 Android 14 降至 Android 13 (API 33), 继续使用官方 Bun 1.4.0 运行时
* `优化` 补充低版本 Android 的限制说明, API 28-32 的系统调用策略需要运行时补丁, 仅降低 Manifest 版本要求无法解决
* `优化` 建立独立的 Android 9+ 实验构建及源码补丁流程, 锁定构建输入 (正式安装包仍使用官方运行时)
* `优化` 安装包校验覆盖 16 KB ZIP 对齐, ABI 内容及运行时大小和摘要
* `优化` 完善实验构建的源码及工具链锁定, 下载校验和双 ABI 构建前检查
* `优化` 补充网络请求, 私有目录文件读写, 实时输出及 TypeScript 示例, 校验脚本引擎指令及单文件运行限制
* `优化` 记录 Android 16 16 KB 模拟环境的兼容性差异, ARM64 转译运行通过但原生 x86_64 启动失败 (不代表普遍支持 16 KB)
* `优化` 实验构建支持从锁定的 Cargo 归档准备离线依赖, 并校验文件完整性
* `优化` 实验构建支持从锁定的 npm 归档重建只读缓存及离线安装依赖
* `优化` 实验运行时支持重复离线构建及双 ABI 产物一致性检查 (尚未完成应用进程验证, 不随正式安装包分发)
* `优化` 发行资产提供对应源码, 补丁, 构建及重新链接说明和许可声明, 支持大文件分卷及 SHA-256 校验
* `依赖` 附加 Kotlin Parcelize Runtime, 用于保留共享 Parcelable 契约类

# v0.1.0

###### 2026/09/01

* `提示` 每次运行一个独立脚本文件, 暂不提供 AutoJs6 内置函数, Java bridge, 多文件项目和相对路径导入
* `新增` bun 引擎, 脚本首行声明 `"bun";` 可通过 Bun 1.4.0 运行 JavaScript/TypeScript (不自动安装依赖)
* `新增` 标准输出及错误输出实时回传, 最终结果包含运行状态及诊断信息
* `新增` 脚本在独立运行时进程中执行, 支持取消, 超时, 运行时信息查询及预热 (默认超时 60 s)
* `新增` arm64-v8a/x86_64 官方运行时, 提供通用及各 ABI 独立安装包
* `新增` 插件发现, 激活及信息查询入口, 配套 10 种语言的用户文档
* `优化` 源码通过文件描述符传输, 大小上限为 16 MiB, 合并输出上限为 8 MiB
* `优化` 运行时从 Android 只读原生库目录启动, 并校验归档及可执行文件的大小, 摘要和 ELF 属性
* `优化` 构建时校验两个 ABI 的 ELF 段对齐不低于 16 KB (尚未经真实 16 KB Android 环境验证)
* `优化` 从 JSON 生成 README, 插件说明及发行历史, CI 检查构建, 文档与运行时产物
* `优化` 最低系统要求暂定为 Android 14 (API 34), 低版本仍需验证系统调用兼容性 (API 31 曾出现 SIGSYS 崩溃)
