******

### 發行記錄

******

# v0.23.0

###### 2026/12/03

* `新增` host.camera 與 AutoJs6 指令碼的 camera 模組一致 (需要 3-Prism Camera 1.0.0 或以上與 AutoJs6 6.8.1 或以上): 列出鏡頭, 拍照, 開啟會話後逐影格分析畫面並控制閃光燈, 變焦, 曝光與對焦, 結果以 Promise 返回; 每個影格在回呼結束後自動回收, 處理不及時以新影格取代舊影格並計入捨棄影格數; 只需要新增的 camera.control 授權, 逐影格分析與照片都不需要影像授權 (照片用 host.camera.recycle 回收); samples/camera-frames.bun.js 示範逐影格分析與拍照
* `新增` 相機會話關閉時 close 事件提供原因 (script, host, pluginUi, cameraDisconnected, policy, error); 使用者在 3-Prism Camera 的介面接管相機 (pluginUi) 時本次執行隨之結束, 與 AutoJs6 指令碼相同
* `新增` host.video / host.audio 與 AutoJs6 指令碼的 video / audio 模組一致 (需要 AutoJs6 6.8.1 或以上, 剪輯與轉換等處理另需 3-Slate Studio): 螢幕錄影與錄音, 媒體資訊, 裁剪, 串接, 變速, 轉碼, 擷取影格, 轉 GIF, 混音與字幕等方法及其 Async 形式均以 Promise 返回, 選項中的 onProgress 接收進度, onStop 在錄製結束後執行; 需要新增的 mediastudio.control 授權, 螢幕錄影另需 screen.capture 與 screen.record 授權, 錄製麥克風聲音 (含 audio.record) 另需 screen.record.microphone 授權, 錄製播放聲音另需 screen.capture 與 screen.record.playback 授權
* `新增` host.speech.prepare / prepareAsync / release 與 host.speech.resident 與 AutoJs6 指令碼的 speech 模組一致 (需要 AutoJs6 6.8.1 或以上, 以及支援預先載入與常駐喚醒的 3-Macaw Speech): prepare 預先載入語音引擎, 加上 keepLoaded 時指令碼結束後仍保持載入, release 歸還保持載入的引擎; host.speech.resident 讀寫常駐喚醒詞及其動作, 開關常駐喚醒, on('hit') 接收命中; 沿用現有的 speech.control 授權, 結果均以 Promise 返回, 外掛或 AutoJs6 不支援時以 FEATURE_UNAVAILABLE 拒絕, host.speech.resident.enabled 此時為 false
* `新增` host.pdf 與 AutoJs6 指令碼的 pdf 模組一致 (需要 3-Paper PDF 1.0.0 或以上與 AutoJs6 6.8.1 或以上): 讀取資訊, 文字, 目錄與圖片, 搜尋, 將頁面算繪為圖片, 合併 (選項 displayNames 指定每個檔案在目錄中的標題), 分割, 擷取, 刪除, 重新排序與旋轉頁面, 由圖片, 文字或 HTML 產生 PDF, 加密與解密, 開啟文件與檢視器等方法及其 Async 形式均以 Promise 返回, 可用 cancel(), 選項中的 signal (AbortSignal) 或 timeoutMs (毫秒) 取消, signal 與 timeoutMs 同時提供時先到者生效, 選項中的 onProgress 接收進度; text 返回 {texts, pages, sources}, outline 返回的目錄陣列另帶 truncated, 目錄太大而只返回了前面一部分時為 true, render 預設寫入 PNG 檔案, encoding 為 'base64' 時返回 Base64, 寫入檔案的結果在 warnings (英文提示) 旁另帶 warningCodes, 每則提示對應一個固定代碼, 方便依代碼顯示自己的文字 (需要 3-Paper PDF 1.1.0, 較早的版本為 null); 需要新增的 pdf.control 授權, 用 OCR 辨識頁面另需 ocr.control 授權
* `新增` host.pdf 新增與 AutoJs6 指令碼一致的表單讀取與填寫 (forms, fillForm), 浮水印 (watermark), 頁首頁尾與頁碼 (stamp), 加入文字層 (addTextLayer), 壓縮 (compress), 修改文件資訊 (setInfo) 與目錄 (setOutline), 產生可搜尋 PDF (makeSearchable) 等方法及其 Async 形式, 開啟的文件也可以使用 (需要 3-Paper PDF 1.1.0 或以上, 外掛為 1.0.0 時以 UNSUPPORTED 拒絕並提示升級); 這些方法使用 pdf.control 授權, makeSearchable 另需 ocr.control 授權; fillForm 的 values 中名為 signal 或 timeoutMs 的欄位按表單欄位填寫, 不作為取消選項
* `新增` host.pdf 的參數超過 32 KiB 時自動經外掛的私有暫存檔案交給 AutoJs6, 可以寫回很長的目錄或用長文字產生 PDF, 參數最多約 16 MiB, 超出時回報錯誤並寫明上限 (需要 AutoJs6 6.8.1 或以上)
* `新增` host.xlsx 與 AutoJs6 指令碼的 xlsx 模組一致 (需要 3-Tally Sheet 1.0.0 或以上與 AutoJs6 6.8.1 或以上): 讀寫 xlsx, xls, csv 與 tsv 試算表, 附加列, 轉換格式, 合併, 分割與移除重複項目, 加密與解密, 開啟活頁簿編輯儲存格, 樣式, 合併儲存格, 條件式格式與資料驗證, 串流寫入大型表格, 開啟表格檢視器等方法及其 Async 形式均以 Promise 返回, 可用 cancel() 取消, 選項中的 onProgress 接收進度; sheet.eachRow 可傳入回呼逐塊處理列, 也可用 for await 逐塊讀取, 日期以 Date 讀寫; 需要新增的 xlsx.control 授權, 讀寫檔案與檢視器都由它涵蓋
* `新增` host.xlsx 的工作表與 AutoJs6 指令碼一樣有 index, rows, cols 與 dimension 即時屬性, 每次讀取都以 Promise 返回目前數值; 表格檢視器會話具有與 AutoJs6 指令碼相同的事件成員 (emit, emitSticky, prependListener, listeners, setMaxListeners 等); 串流寫入時未等待的呼叫也按指令碼中的順序執行, 某次傳送失敗或被 cancel() 取消後只再送出外掛尚未接收的列, 不會重複寫出
* `新增` host.xlsx 新增與 AutoJs6 指令碼一致的範本填入 (fill), 表格轉圖片 (renderImage, 開啟的工作表也可以使用), 工作表圖表的新增, 讀取, 修改與刪除 (addChart, charts, updateChart, removeChart) 以及串流寫入時新增圖表 (writer.addChart) 等方法及其 Async 形式 (需要 3-Tally Sheet 1.1.0 或以上, 外掛為 1.0.x 時以 UNSUPPORTED 拒絕並提示升級); renderImage 未提供輸出路徑時傳回與 host.images 相同的圖片, 用 host.images.recycle 回收; 這些方法同樣只需要 xlsx.control 授權; 使用 3-Tally Sheet 1.1.0 時也可以讀寫 ods 試算表 (串流寫入除外)
* `新增` host.xlsx 的 XlsxError 與 AutoJs6 指令碼一樣在已知時帶有 cause, sheet 與 ref 屬性; renderImage 超出單張圖片的上限而以 LIMIT_EXCEEDED 拒絕時, maxScale 屬性提供能容納的最大 scale
* `新增` host.xlsx.fill 方法支援 format 選項參數, 用於指定輸出格式 (xlsx, xlsm, xls 或 ods), 優先於輸出路徑的副檔名
* `優化` 相機分析的擷取影格與逐影格回收不計入每次執行 1024 次宿主呼叫的上限, 長時間分析不會因此中斷
* `優化` 錄製與處理期間查詢進度與結果的呼叫不計入每次執行 1024 次宿主呼叫的上限, 長時間錄製或處理不會因此中斷
* `優化` host.video / host.audio 的 TypeScript 宣告 (由 Node.js 外掛的宣告產生) 逐項對照 3-Slate Studio 的選項: 每個方法的選項, 傳回值與時間軸 (compose) 的欄位都有確切型別, 編輯器能提示並檢查; 外掛不支援的寫法 (frames 的 webp 格式, frame / thumbnail 的 height, toGif 的 dither 字串) 不再出現在宣告中, flip 可取 both; host.video.record 未指定尺寸時依裝置的 H.264 編碼器能力取預設尺寸
* `優化` host.images.getScreenCaptureOptions 的 TypeScript 宣告增加 shared 與 participants 屬性 (需要 AutoJs6 6.8.1 或以上), 分別表示本次執行是否與其他指令碼, 執行或網頁共用螢幕擷取工作階段, 以及工作階段目前的參與者數
* `優化` host.speech 的 TypeScript 宣告 (由 Node.js 外掛的宣告產生) 補上 3-Macaw Speech 1.7.0 的新選項與欄位 (需要 AutoJs6 6.8.1 或以上): 辨識, listen 與 wake 的 thenListen 的 timestamps 選項及結果中附時間的逐字結果 words, wake 的 autoYield (其他應用程式錄音時讓出麥克風), host.speech.resident.set 的 autoYield 與 get 傳回的 paused / autoYield, 錯誤碼 MICROPHONE_BUSY, 以及功能名稱 speechTimestamps, speechPause 與 speechAutoYield; 暫停與繼續喚醒只在 AutoJs6 指令碼中提供, host.speech 中沒有對應成員
* `優化` 在 AutoJs6 6.8.1 或以上產生的打包應用中, host.gallery, host.camera, host.terminal, host.installer, host.plugins.tools 與 host.yolo 無法使用 (這些模組只在 AutoJs6 中提供), 行為與 AutoJs6 指令碼一致: isAvailable 傳回 false, terminal.state 傳回 'unavailable', installer.status 傳回 {available: false, reason}, installer.authorizer.available 與 plugins.tools.list / providers 傳回空陣列, 其餘方法以 PACKAGED_APP_UNAVAILABLE 拒絕, 與裝置上是否安裝了對應外掛無關
* `優化` 在 AutoJs6 6.8.1 或以上產生的打包應用中, host.video / host.audio 只能錄製, host.files.batchRename 只保留歷史成員 (處理與重新命名需要的外掛只在 AutoJs6 中使用), 行為與 AutoJs6 指令碼一致: video / audio 的 isAvailable 傳回 false, cancelAll 傳回 0, batchRename.isAvailable 傳回 false, history 傳回空陣列, deleteHistory 傳回 false, clearHistory 傳回 0, undo 以 UNDO_UNAVAILABLE 拒絕, 其餘方法以 PACKAGED_APP_UNAVAILABLE 拒絕, 與裝置上是否安裝了對應外掛無關
* `優化` 外掛中心中的使用說明重新撰寫, 分為開始使用, 主要功能, 在指令碼中使用, 執行需求與常見問題五部分
* `優化` 外掛中心中的使用說明, README 與 TypeScript 宣告 (host-client.d.mts) 註解中的 AutoJs6 文件連結改為 GitHub Pages 上的位址 (supermonster003.github.io/AutoJs6-Documentation)

# v0.22.0

###### 2026/11/01

* `新增` Bun.file 與 node:fs 可以讀寫共享儲存 (如 /sdcard): 外掛現在宣告 "所有檔案訪問許可權", 需要在系統設定裡開啟; 指令碼報出共享儲存的 EACCES / EPERM 時, AutoJs6 提示一次並可跳轉到該設定頁, 每次執行最多一次, 錯誤本身不變
* `新增` host 的 util, species, s13n, cvt, fmt, jsox, pinyin 及全域性資料函式與 AutoJs6 指令碼一致
* `新增` host 的 colors / Color, files, zip, mime, 計時記錄器, storages 和 mediainfo 與 AutoJs6 指令碼一致; 全域性 open, Color, axios, dayjs, pangu, cheerio 和 i18n
* `新增` host 的 app, shell, shizuku 模組與 ShellProcess 與 AutoJs6 指令碼一致, 結果以 Promise 返回
* `新增` host 的 autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build 及 notifications 的擴充套件成員與 AutoJs6 指令碼一致, host.global.install() 把全域性系統函式與 R 裝到 globalThis
* `新增` host 的 device, sensors 和 media 與 AutoJs6 指令碼一致
* `新增` host 的 ui, floaty, web, compose, terminal, toast 和 console 與 AutoJs6 指令碼一致, 介面在 AutoJs6 中顯示; 需要新增的 terminal.control, floaty.control, floaty.raw 和 floaty.touch 授權
* `新增` host 的 automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector 與 events 的按鍵, 觸控監聽與 AutoJs6 指令碼一致; 需要新增的 accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control 和 yolo.control 授權
* `新增` host 的 colors.theme, gallery (需要 3-Maple Image), files.batchRename (需要 Batch Rename), speech.speaker, speech.diarize, speech.detectLanguage 和 speech.tag; 需要新增的 theme.control, gallery.control 和 batchrename.control 授權, 預設關閉; 獨立簽名的打包應用呼叫不到 3-Maple Image 與 Batch Rename
* `新增` Flow 物件的 await() 和 sync(timeout), 兩者都返回 Promise, 寫作 await chain.sync(); 超過 timeout (毫秒) 時以 TIMEOUT 錯誤拒絕, 流程繼續執行, 與 AutoJs6 指令碼相同
* `修復` terminal 會話的 waitFor 之後緊跟 write 時, 回顯很快的輸出可能被 waitFor 錯過而超時的問題
* `修復` chooseFiles() 之後立即呼叫 web.cancelFileChooser() 時檔案選擇器可能沒有關閉的問題
* `修復` files.open, files.toFile 和 zip 的相對路徑沒有按指令碼所在目錄解析, 找不到指令碼旁邊的檔案的問題
* `修復` shell.exec 執行很快結束的命令時偶爾以 ERR_STREAM_DESTROYED 錯誤失敗的問題
* `修復` WIDTH / HEIGHT 與 setScreenMetrics 的縮放沒有使用完整螢幕尺寸的問題
* `優化` 一次請求可攜帶的宿主授權上限 64 -> 128
* `優化` ocr 的結果帶有隻讀的 extras 物件, 選項宣告補全 useOpenCL, mergeLine 等識別選項
* `優化` host.speech.models.list 的型別宣告補全 updateAvailable 和 latestVersionCode, 可據此判斷已安裝的模型有沒有新版本 (需要 3-Macaw Speech 1.4.0 或以上)

# v0.21.0

###### 2026/10/22

* `新增` Node.js/Bun/Worker 的 ai.agent 任務控制與事件, 註冊指令碼上下文和結果回傳, 以及封裝應用程式的獨立授權

# v0.20.0

###### 2026/10/22

* `新增` Node.js, Bun 與 Worker 的 AI 文字生成, 串流結果, 模型目錄及持續工作階段, 支援取消與 3-Stone AI 對打包應用程式的個別授權

# v0.19.0

###### 2026/10/21

* `新增` Node.js, Bun 與 Worker 的 Flow within/scope 範圍繼承, 羅盤導覽和結果投影, 以及 press/swipe/gesture/gestures 手勢多載

# v0.18.0

###### 2026/10/21

* `新增` Node.js, Bun 及 Worker 的 Flow 進階點擊, 捲動, 輸入, 清單擷取與真實事件等待, 支援監聽就緒, 快照驗證和取消
* `修復` Bun 介面事件等待阻塞其他宿主呼叫並導致 Flow 非同步驗證逾時的問題

# v0.17.0

###### 2026/10/21

* `新增` Node.js, Bun 及 Worker 的 flow 非同步鏈與條件/穩定性等待, 支援分支取消, 單一步驟重試及宿主介面快照

# v0.16.0

###### 2026/10/21

* `新增` Bun mail.control: 郵件帳戶連線, 郵件操作, 附件與信箱監聽, 支援取消及 Worker 結束清理
* `修復` Bun 能力名稱型別遺漏 tts.control, speech.control 和 epub.control 的問題

# v0.15.0

###### 2026/10/21

* `新增` Bun: EPUB 書籍讀取, 資源匯出, 搜尋及含事件的閱讀器工作階段

# v0.14.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的 speech 語音辨識與模型管理介面, 支援 WAV/PCM, 聽寫與喚醒工作階段, 模型安裝/匯入, 語音合成及取消清理

# v0.13.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的文字轉語音介面, 支援引擎與音色查詢, 朗讀, 靜音工作, 音訊檔案合成和工作事件

# v0.12.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的 Java 回呼代理, 子類別產生和 JAR/DEX 載入, 支援 Promise 回傳值, 父類別呼叫及執行結束清理

# v0.11.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的 Java/Android 物件互操作, 支援公開建構函式和成員, 陣列, 精確 long 值, 明確多載及應用程式 Context 控制代碼

# v0.10.0

###### 2026/10/19

* `新增` Node.js/Bun 的 Android 物件輔助介面及 Worker 封裝, 支援 Paint, ColorStateList, 主題色和 FileProvider URI
* `新增` Node.js/Bun 的持久日曆與 IntentTask API, 支援每日, 每週, 每月, 每年, 單次, 倒數計時和廣播工作

# v0.9.0

###### 2026/10/19

* `新增` Bun 與 Node.js Worker 的裝置控制及對話方塊 API, 支援亮度, 音量和獨立視窗清理

# v0.8.0

###### 2026/10/19

* `新增` Bun 與 Node.js Worker 的宿主事件及通知 API, 支援獨立訂閱與通知清理

# v0.7.0

###### 2026/10/19

* `新增` Bun, Node.js 及 Worker 的宿主 Shell API, 支援串流輸入輸出, Shizuku 授權與程序清理

# v0.6.0

###### 2026/10/19

* `新增` Bun 與 Node.js Worker 的感測器取樣及訂閱 API, 支援取消和監聽器自動釋放

# v0.5.0

###### 2026/10/19

* `新增` Node.js Worker 與 Bun 的 database/sqlite API, 支援參數化查詢, 交易和資料庫持久化

# v0.4.0

###### 2026/10/19

* `新增` Bun 檔案與持久化儲存 API, 支援獨立授權的宿主檔案讀寫及 Node.js 儲存互通

# v0.3.0

###### 2026/10/19

* `新增` Bun 無障礙, 應用程式操作與剪貼簿 API 對齊 Node.js 對應介面, 支援獨立授權和打包應用程式

# v0.2.14

###### 2026/10/18

* `新增` Node.js/Bun 的 WebView 螢幕共享適配, 前景服務背景錄音及原生背景攝影機錄影, 包括 Node Worker 封裝

# v0.2.13

###### 2026/10/18

* `新增` WebView getUserMedia/MediaRecorder 串流音訊與影片, 支援等待網頁 Promise, 明確申請 Android 媒體權限及 Worker 生命週期管理

# v0.2.12

###### 2026/10/18

* `新增` Bun: WebView 影片拍攝與前景 AAC/M4A 錄音, 支援媒體參數, 可設定選擇等待時限及暫存檔案清理

# v0.2.11

###### 2026/10/18

* `新增` Bun: WebView 完整照片拍攝, 儲存和目錄選擇, 文件位元組讀取, blob/data 分塊下載及所選位置輸出
* `新增` Bun 專案的 timeoutMs 執行期限設定, 適用於等待拍照或檔案操作的腳本及封裝應用

# v0.2.10

###### 2026/10/18

* `新增` Bun: WebView HTTP(S) 下載, 系統檔案選擇及非同步 WebViewClient/WebChromeClient 回呼, 支援原生導覽和資源規則

# v0.2.9

###### 2026/10/18

* `新增` Bun: WebView 頁面載入與 JavaScript 回傳值, Drawer 側欄, Toolbar 導覽與選單, ViewPager 頁面及非同步原生事件

# v0.2.8

###### 2026/10/18

* `新增` Bun 支援常用 XML 表單與版面配置元件及原生 View 非同步屬性代理, 包含循序賦值, 錯誤復原

# v0.2.7

###### 2026/10/18

* `新增` Bun 支援執行所屬 View 控制代碼, 非同步 AndroidView 工廠與 XML Compose 容器掛載, 同步支援打包應用程式
* `新增` Bun Runtime 支援獨立簽署的 Bun 專案, 使用明確的宿主能力宣告及配套 Runtime Kit 實現 Compose 互通

# v0.2.6

###### 2026/10/18

* `新增` 明確匯入的宿主 API 用戶端, 提供 Pinyin/Pinyin4j, 即時座標換算與主控台控制, 附 TypeScript 宣告及獨立能力授權 (需要配套 AutoJs6 宿主)
* `新增` 宿主用戶端支援完整 OpenCC 轉換及常用影像 API, 包含像素讀取, 編解碼, 變換, 找色與依執行回收的影像控制代碼; 宿主圖片檔案存取採用獨立授權且預設關閉
* `新增` Bun 支援獨立授權的螢幕擷取, Android 錄製權限申請, 逾時/取消清理和重新申請
* `新增` Bun screenRecorder 支援 H.264 MP4 螢幕錄製, 可選麥克風/應用程式播放/混合 AAC 音軌及錄製期間擷取畫面, 包含獨立音訊授權和取消清理
* `新增` Bun images 支援進階濾鏡, 色彩空間轉換, 多點尋色, 圓形偵測, 相似度指標及 URL 載入
* `新增` Bun images 支援 SIFT/ORB 特徵擷取與比對, 回傳場景座標和 ObjectFrame 幾何資訊, 並管理執行內的 Mat/特徵控制代碼
* `新增` Bun images 支援 PNG 量化和壓縮, 提供品質/記憶體度量, 二進位結果及檔案描述元輸出
* `新增` Bun UI 與 Compose 支援原生版面配置, 資料元件, 響應式狀態及視窗事件, 提供獨立授權與視窗自動清理
* `修復` 座標用戶端將明確傳入的 undefined 首參數誤作無參尺寸查詢或零座標的問題
* `優化` 外掛程式中心圖示採用統一工作台調整後的尺寸, 位置, 明暗圖稿與圓形底色, 保留可重建原稿和參數
* `優化` Android 系統應用程式資訊圖示與圖示工作台共用圖稿及明暗底色, 保留外掛程式中心透明圖稿與現有啟動器選項

# v0.2.5

###### 2026/09/20

* `提示` 正式外掛程式仍要求 Android 13 (API 33) 或更新版本
* `修復` AGP 9.1 建置時的 SDK XML v4 解析警告及 JVM 單元測試組裝工作誤觸發 APK 原生程式庫對齊檢查的問題 (共用建置外掛 1.8.3)
* `優化` 歸檔已發布 v0.2.4 的 APK/對應原始碼資產驗證與四個環境在最終發布位元組上的最終簽名包驗收: Sony API 33 arm64 與 Xiaomi API 35 universal 從已發布 v0.2.3 原地覆蓋升級, Redmi API 33 arm64 與 x86_64 API 33 AVD 全新安裝, force-stop 前後各 11/11 組 (第十一組為處理程序內 broker 的動態能力橋); 本次沒有 16 KiB 裝置在線, 執行階段載荷自 v0.2.2 起未變; 已發布標籤不重寫, Android/16 KB 相容範圍不擴大

# v0.2.4

###### 2026/09/16

* `新增` M7 第二部分: 執行期動態呼叫能力橋與前兩項動態能力 `ui.toast` / `device.info`. 宿主在 runScript 請求裡攜帶 `hostCapabilityBridgeVersion = 1`, `hostCapabilityBroker` (IBinder) 與 `hostCapabilities` (已授權能力 ID) 時, 插件為本次執行在私有快取目錄建立 unix socket (環境變數 `AUTOJS6_HOST_BRIDGE_SOCKET`), 指令碼用 `fetch(url, { unix })` 發 `GET /v1/info` 與 `POST /v1/<能力 ID>` (JSON 請求 <= 64 KiB, 結果 <= 256 KiB, 每次執行至多 1024 次, 4 路並行, 單次 10 s 逾時), 插件經 oneway AIDL `IBunHostCapabilityBroker` 中繼給宿主並只接受宿主 UID 對本次執行的回呼; 橋級錯誤碼 (INVALID_REQUEST 400, NOT_GRANTED 403, UNKNOWN_CAPABILITY 404, PAYLOAD_TOO_LARGE 413, TOO_MANY_REQUESTS/QUOTA_EXCEEDED 429, HOST_UNAVAILABLE 503, TIMEOUT 504, INTERNAL 500) 只出現在 JSON 回應裡, runScript 終態錯誤碼集合不變, 終態新增 `hostBridgeDelivered` 與 `hostCalls`; 執行結束即關閉 socket 與在途呼叫. 能力位 `SUPPORTS_HOST_CAPABILITY_BRIDGE`, 共享契約 AAR 升級為 22437 bytes; 未提供橋的宿主行為完全不變
* `優化` Android 17 區域網路授權統一移至外掛程式中心啟用流程及外掛程式設定, 不再提供啟動器授權頁面; 未獲授權時保持關閉並靜默略過自動啟動
* `優化` 封存已發布 v0.2.3 的 APK/對應原始碼資產驗證及五個環境在最終發布位元組上的最終簽署套件驗收: Sony API 33 arm64 與 Xiaomi API 35 universal 從已發布 v0.2.2 原地覆蓋升級, Redmi API 33 arm64, x86_64 API 33 AVD 與 Samsung SM-A566B API 36 原生 arm64 16 KiB 實機全新安裝, force-stop 前後各 10/10 組 (第十組為宿主資訊快照); 已發布標籤不重寫, Android/16 KB 相容範圍不擴大
* `優化` 支援 Android 17 (SDK 37), 提供外掛獨立的本機網路權限控制及復原指引

# v0.2.3

###### 2026/09/16

* `新增` M7 第一項宿主能力: 唯讀的宿主資訊快照. 宿主在 runScript 請求裡攜帶 `hostInfoVersion = 1` 與 `hostInfo` (套件名稱, 可選的 versionDate 與 languageTag) 時, 插件核對套件名稱屬於 Binder 呼叫方 UID, 自行透過 PackageManager 解析宿主版本, 把宿主/插件/本次執行的事實寫成不超過 16 KiB 的 JSON 放到執行目錄的 `autojs6/host-info.json` (`project` 之外, 隨執行目錄刪除), 並透過環境變數 `AUTOJS6_HOST_INFO_FILE` 告知腳本; 終態新增 `hostInfoDelivered`. 能力位 `SUPPORTS_HOST_INFO`; 環境變數前綴 `AUTOJS6_` 歸插件保留, 宿主請求攜帶即以 INVALID_REQUEST 拒絕, 冒用套件名稱或未知版本同樣在啟動 Bun 之前拒絕. 共用契約 AAR 升級為 14073 bytes, 未提供快照的宿主行為完全不變
* `優化` 封存已發布 v0.2.2 的 APK/對應原始碼資產驗證及四個環境的最終簽署套件驗收: Sony API 33 arm64 與 Xiaomi API 35 universal 從已發布 v0.2.0 原地覆蓋升級, Redmi API 33 arm64 與 x86_64 API 33 AVD 全新安裝, 各在 force-stop 前後通過 9/9 組; 不改寫已發布標籤, 不擴大 Android 或 16 KB 相容性聲明
* `優化` 用從宿主 master (7c31269cc) 本地建置的 AutoJs6 與已發布的 v0.2.2 x86_64 外掛程式在 API 33 AVD 上驗證宿主到外掛程式的真實專案往返: 含相對匯入與 JSON 匯入的 project.json 專案, package.json 的 TypeScript 專案, 以及仍按單檔案失敗的裸檔案對照; 宿主自身的發布仍待進行
* `優化` 為 v0.2.2 發布證據補充原生 arm64 16 KiB 硬體上的簽章最終 APK 驗收: 已發布的 arm64-v8a APK 在 Samsung SM-A566B (API 36, Remote Test Lab) 全新安裝, force-stop 前後各通過 9/9 組, 安裝後位元組綁定到發布資產, 驗收後已解除安裝; 記錄現涵蓋五個環境
* `優化` 用同一本地建置的 AutoJs6 宿主 (master 7c31269cc) 與已發布的 v0.2.2 arm64-v8a 外掛程式在兩台原生 ARM64 實機上重複宿主到外掛程式的真實專案往返: Samsung SM-A566B (API 36, 16 KiB 頁) 與 Redmi 22120RN86C (API 33) 各執行 project.json 專案兩輪, package.json 的 TypeScript 專案一輪以及裸檔案對照, 結果均符合預期; 宿主是否發布仍由使用者決定
* `優化` 在 Redmi 22120RN86C (API 33) 與 Samsung SM-A566B (API 36, 16 KiB 頁) 上執行含兩項新用例 (快照僅在提供時交付並核實, 宿主全域以 ReferenceError 明確失敗) 的 instrumentation 套件, 各 OK (17 tests); 並用本機建置的 AutoJs6 宿主 (master d9b4033bd + attachHostInfo) 與本機 0.2.3 release 插件在 Redmi 與 Samsung 各完成宿主到插件的快照往返: 單一原始碼與 project.json 專案都讀到核實後的宿主/插件/執行事實, 撤銷宿主授權後腳本得到 absent, 恢復後再次得到快照, 宿主已還原為使用者原 APK; 記錄見 docs/compatibility/2026-09-16-m7-host-info-snapshot

# v0.2.2

###### 2026/09/15

* `新增` 新增透過工作區封存執行多檔案專案 (M6): 共享契約增加 workspaceArchiveVersion, workspaceEntryPoint, workspaceMaxEntries 與 workspaceMaxBytes 請求鍵及 SUPPORTS_WORKSPACE_ARCHIVE 能力位, runScript 把有界 ZIP 快照原子展開到本次執行的私有工作區後, 以專案目錄為工作目錄執行進入點檔案. 規則: 只接受相對路徑, 拒絕穿越/絕對/反斜線/冒號/控制字元路徑, 大小寫與 Unicode 形式不敏感的重複偵測, 檔案/目錄衝突檢查, 最多 16384 項目, 解壓後 64 MiB 且單檔案 16 MiB, 進入點檔案檢驗與取消清理; 只建立一般檔案和目錄, 不帶該鍵的宿主繼續走不變的單一原始碼路徑. 需要宿主打包專案目錄; AutoJs6 引擎側改動已同步準備, 尚未發佈
* `修復` Release 校驗器改為以相對的壓縮檔名稱讀取專案原始碼壓縮檔成員, 使監督器原始碼精確核對在 Windows 的 GNU tar 下同樣可用; CI 與已發布資產不變
* `修復` 修復實驗 watch 重新載入在 close_range 失敗時洩漏描述符的問題: 在 exec 前使用既有有界 raw syscall fallback 為實際 FD 標記 CLOEXEC, 設定不完整時停止執行. 保留 stdio, 明確 IPC 和原訊號生命週期. GCC/Clang 完整原始碼對照涵蓋真實 exec, 高位 FD, 降低後的硬限制和注入失敗; 新 native 建置與不變的 Android 測試套件分別記錄. 歷史失敗, 官方產物及發佈界限維持不變
* `修復` 修正 Bun 原始碼更新後歷史實驗 JSC 候選的驗證: 綁定完整且不可變的建置封存, 新建置仍嚴格核對目前輸入
* `修復` 修復實驗 Android epoll 等待提前交付呼叫者已封鎖的 pending 訊號: 保留 caller mask, 並在呼叫點維持既有 epoll_pwait2 停用. GCC/Clang 回歸直接編譯修復前後的完整等待函式; 全新 native 建置與原定義裝置套件獨立取證, 保留十一補丁失敗檔案及官方支援範圍. 原定義套件在五個原生 4 KiB 環境各兩輪通過: 應用程式探針 330/330, Binder 80/80. 兩次 API 28 ART 啟動失敗獨立封存, 第三次相同 APK 兩輪通過; 新原始碼原固定測試的 Samsung ARM64 裝置門檻已補齊; JSC rebase 已另行記錄
* `修復` 歷史十一補丁結果: 修復實驗 Android spawn 提前交付 pending SIGSYS: 父執行緒保留呼叫者 mask, 僅子路徑允許設定階段的訊號處理, 呼叫者封鎖 SIGSYS 時使用既有子程序 cgroup 加入路徑. GCC/Clang 主機回歸涵蓋完整正式函式及舊原始碼失敗對照; 新原始碼建置與裝置證據獨立記錄, 不轉移歷史驗收或擴大官方支援. 裝置複測確認 spawn 返回時訊號保持, 但非同步等待期間仍提前交付; 獨立唯讀 epoll 暫存器/遮罩證據定位下一處阻斷, 完整 33 項門檻仍未通過
* `修復` 修正執行環境啟動檢查的暫時失敗被永久快取的問題: 失敗完成後等待 30 秒, 在後續請求時重試, 並行請求共用同一次檢查; 各檢查輸出串流限制為 4 KiB. 保留本地化摘要, 加入 API, ABI, 階段, 執行環境身分, 結束碼和重試診斷, 明確標示訊號僅為推斷; 原生位元組及支援範圍不變
* `修復` 修復實驗版 Android 在封鎖 SIGSYS 時首次非同步 spawn 的 pidfd 探測當機, 透過既有 waiter 備援路徑保留呼叫執行緒遮罩及 pending 訊號. 十修補執行階段在五個原生 4 KiB 環境通過原 31 項探針 (310/310) 和完整八項 Binder (80/80). 恢復建置完成證據時明確保留原退出碼缺失, 獨立封存首次 ART 啟動失敗. JSC rebase 及 Release 門檻仍未完成, 官方位元組不變
* `修復` 修復實驗版原生 x86_64 16 KiB 的 JavaScriptCore 啟動中止: 以明確大頁/JIT/配置器設定重新編譯 pinned WebKit 並重新連結 Bun, 在 4 KiB 和 16 KiB AVD 各兩輪完整 Binder 通過 (32/32). 官方位元組及其 4 KiB 防護保持不變, Release 驗收另行進行
* `優化` 新增透過正式 Binder 服務執行的四個固定離線 TLS/IPv6 模式: TLS 1.2/1.3, 憑證與主機名稱拒絕, 已驗證 HTTPS, IPv6 TCP/UDP/HTTP. 綁定公開測試憑證, 精確原始碼, APK 和兩個套件的 UID, 維持原測試套件計數與發佈邊界
* `優化` 新增透過正式 Binder 服務執行的四個固定離線 API 模式: 檔案及目錄監聽, 執行個體級本機 DNS, 二進位 TCP 半關閉, HTTP 重新導向/串流讀取/取消. 綁定精確原始碼, APK 和兩個套件的 UID, 保留失敗記錄, 原測試套件計數與發佈邊界維持不變
* `優化` 新增保留原七模式壓力順序, DFG 提前停止邏輯與斷言的獨立診斷. 在重新拋出失敗前記錄有界逐輪資料, 核對精確原始碼與兩個套件的 UID, 保持歷史結果和相容性計數不變
* `優化` 新增獨立的完整取樣堆疊與行內呼叫端診斷, 固定比較 PC 映射開關. 保留原熱迴圈和門檻, 核驗額外 profiler 選項的最終值, 每類儲存首份完整堆疊並明確記錄位元組超限省略, 獨立核對呼叫端身分和編譯決定, 不增加相容性通過數
* `優化` 新增有界 JSC 採樣 PC 映射對照: 原樣重用四段工作負載, 讀回實際生效選項, 保留編譯器內聯決定, 真實執行層級及 exit 1. 第二輪反轉對照順序, 原測試, 預算, 原生位元組與支援範圍不變
* `優化` 新增固定四段 JSC profiler 重新啟動/清空診斷及明確不執行目標函式的 exit 1 對照. 保留階段證據, 時間戳記和原始 UID 清理記錄, 不改變原壓力/取樣測試或聲稱重現歷史故障
* `優化` 新增獨立有界 DFG 取樣診斷, 記錄逐次取樣時間, 呼叫數, 堆疊框架分布和最佳化計數. 保留樣本不足時的結束結果及精確原始碼/APK/UID 證據, 不改變原壓力測試, 預算, 執行環境或相容接受數
* `優化` 補充開發環境磁碟維護指南, 清理建置快取與已退役模擬器時保留執行環境來源, 測試產物和失敗紀錄
* `優化` 獨立鎖定十三修補大頁 JSC 候選: 兩次全新 Bun 乾淨建置實際結束碼均為 0, 完整產物一致且 21 項建置輸入未漂移. 重用原獨立 JSC 程式庫及 ICU, 新 APK 與原 Binder/七模式壓力迴歸獨立綁定, 不轉移歷史成績或擴大發行範圍
* `優化` 為固定 watch/reload 診斷加入有界 SIGABRT 唯讀快照, 保留原訊號傳遞及預算. 原生 ARM64 API 28/31 共 16 次 plain/traced 觀察完成 32 次重新載入, 擷取 24 次一般 SIGSYS, 套件和 UID 已清理; 未重現的原 API 28 中止原因仍待查明, 不增加相容通過數
* `優化` 新增固定 native/TRAP watch/reload 回歸, 保留十二補丁原生位元組和原33項. 四個 ARM64 / 4 KiB 實機環境中原項264/264通過, 新模式14/16失敗, 32次重新載入暴露28次 FD繼承洩漏; Sony 5.15原生對照通過, 強制TRAP失敗. 保留三個原始碼綁定APK批次和早期驗證器修正, 核對全部套件及UID清理. native修復, 擴展相容性和Release門檻仍未完成
* `優化` 完成十二補丁 Samsung SM-F936U / API 32 / 原生 ARM64 / 4 KiB 回歸: 兩輪原探針 66/66, 完整 Binder 16/16. 與 API 36 批次重用相同三個 APK, 40 個 pending 保持檢查點與十二個 child 觀測通過. 三個測試套件解除安裝, 三個 UID 處理程序清零, 專用 ADB 關閉且無 AVD 操作. 原固定測試的兩項 Samsung 裝置門檻已補齊, baseline 七環境累計 462/462 探針與 112/112 Binder; 廣泛 runtime, 壓力與 Release 門檻仍未完成
* `優化` 完成十二補丁原位元組在 Samsung SM-A566B / API 36 / 原生 ARM64 / 硬體 16 KiB 的回歸: 兩輪原 33 項探針 66/66, 完整 Binder 16/16. 四個 pending 訊號模式保留 40 個檢查點及十二個 child 觀測, 最後各向原 caller 交付一次. 重用相同 APK, 無 native 重建; 解除安裝後三個 UID 處理程序清零, 關閉本輪專用 ADB 且無 AVD 操作. baseline 六環境累計 396/396 探針與 96/96 Binder; ARM64 API 32, 廣泛 runtime 與 Release 門檻仍未完成
* `優化` 完成十二補丁大頁 JSC 候選在 API 36 原生 x86_64 的 4 KiB/16 KiB 使用者頁回歸: 同一 83 輸入 APK 的原 Binder 通過 32/32, 固定壓力模式通過 28/28. 初次低記憶體服務終止獨立封存, 相同 APK 在不改設定或預算的完整重試中通過. 解除安裝後獨立檢查兩個套件 UID 均無程序, 區分 x86 頁模擬, Samsung baseline 與 Release 門檻
* `優化` 獨立鎖定十二補丁大頁 JSC 候選, 兩次全新 Bun 乾淨建置一致, 保留實際結束碼並驗證 21 項建置輸入未漂移. 精確重用原獨立 JSC 程式庫和 ICU, 保留歷史候選, 讓隔離 Binder 工具使用新的原始碼鎖. 原壓力測試, 語意驗證器與預算不變, 裝置和 Release 驗收另行記錄
* `優化` 新增固定 pending-SIGSYS spawn 探針與獨立訊號追蹤: 原生 ARM64 API 28/31 的兩個新模式各失敗兩次, 原 31 項全部通過; 八次追蹤確認 SI_TKILL 提前遞送. 封存失敗, 原始碼/APK 綁定及清理記錄, 不修改 native 位元組或擴大相容聲明
* `優化` 執行錯誤摘要涵蓋全部 10 種語言, 保留固定錯誤代碼及有界技術詳細資訊; 啟動, Android 要求, 逾時及輸出超限說明直接取自同一組 Android 資源. 快取的分頁大小拒絕依外掛程式目前語言顯示, 診斷截斷保留完整 Unicode 字元
* `優化` 新增自動產生的相容性證據矩陣, 完整索引來源報告並綁定歷史封存摘要, 由 CI 檢查同步差異; 依執行環境, 裝置和測試套件保留結果及失敗/初步診斷, 不增加裝置驗收或擴大正式支援範圍
* `優化` 新十修補大頁 x86 候選在 API 36 的 4 KiB/16 KiB 使用者空間頁完成迴歸: 同一對 APK 綁定 77 項輸入, 原 Binder 測試 32/32, 原固定壓力模式 28/28 全部通過. 精確位元組, 原始結果及清理另檔保留, 不改寫歷史; x86 16 KiB 仍是 4 KiB 核心頁上的 ABI 模擬, 不表示 Release 或效能驗收
* `優化` 獨立綁定十修補大頁 JSC 候選, 要求兩份一致的 clean Bun 建置, 保留真實驅動退出碼並精確重用原 JSC 輸入. 隔離 Binder 工具改用綁定新原始碼的獨立鎖, 歷史及官方位元組保持不變; 裝置與 Release 驗收另行記錄
* `優化` 新增簡體中文疑難排解指南, 提供最小指令碼, 症狀/原因/處理對照及有界問題回報指引, 並從十語言 README 連結, 不改變執行階段能力
* `優化` 完成未改動十修補執行階段的三星迴歸: 原生 ARM64 API 32 / 4 KiB 與 API 36 / 16 KiB 使用完全相同的 APK, 各通過兩輪原 31 項探針 (62/62) 和兩輪完整八項 Binder (16/16). 七個原生環境累計探針 434/434, Binder 112/112. 精確繫結原始碼, APK 和清理證據, 未重新編譯 native 或操作 AVD; JSC rebase, 擴充執行階段矩陣和 Release 門檻繼續開放
* `優化` 新增獨立 test-only SIGSYS 觀察器: 原生 ARM64 API 28 四次失敗直接定位 pidfd_open, 未追蹤對照同樣失敗, API 31 對照通過. 綁定原始證據, 保留初版工具失敗, 驗證訊號轉送, 防竄改和清理; 此診斷不等於新執行階段, Binder 或 Release 驗收
* `優化` 新增兩個固定 blocked-SIGSYS 非同步 spawn 探針, 保持原 29 項定義和 native 位元組不變: 四個原生 4 KiB 環境通過 248/248, 但 Sony API 28 的兩個新模式各失敗兩次, exit 159 (整體 58/62). 四次失敗獨立嚴格封存, 相容性門檻維持未通過; 清理測試套件, UID 行程和本輪 AVD, 不新增 Binder, 16 KiB 或 Release 驗收結論
* `優化` 補齊 Samsung SM-A566B / API 36 上四種硬 FD 上限模式的原生 ARM64 16 KiB 驗證: 同一 APK 和未變動的 29 項探針兩輪通過 58/58, 含 8 次硬上限觀測, 原生 close_range 與 forced-TRAP 回退均成功. 解除安裝後 UID 行程為零, 未操作 AVD; 七環境累計 406/406. 未重編 native, 未重跑 Binder, 不作為 Release 驗收
* `優化` 確認 Samsung Galaxy Z Fold4 SM-F936U 實際為 API 32 / Android 12L, 原生 ARM64 / 4 KiB: 現有 Binder 兩輪 16/16, 未變動的 29 項應用程式探針 58/58, 含全部 8 次硬上限驗證. 精確綁定 APK/原始碼/原始證據, 解除安裝三個測試套件並確認 UID 行程為零, 未操作 AVD. 原生位元組不變; 新四模式的 ARM64 原生 16 KiB, 擴充矩陣與 Release 門檻仍未完成
* `優化` 保留原 25 項定義和執行階段位元組, 新增四項 Android FD 硬上限探針: 五個原生 4 KiB 環境各兩輪 29/29 (合計 290/290), 含 40 次硬上限驗證. 軟/硬上限降至 128 後啟動 CLOEXEC 和兩種 spawn API 均正確, 應用程式和 supervisor 上限不變. 綁定原始證據, 清理測試套件和本輪 AVD; FD 70000, 新案例原生 16 KiB 與 Release 門檻仍未完成
* `優化` 新增獨立有界 JSC 壓力驗收: API 36 x86_64 的 4 KiB 與模擬 16 KiB 使用者空間頁各兩輪通過七種離線模式 (28/28), 包含 LLInt/Baseline/DFG/FTL 實際取樣, GC, Wasm 及 64 個 worker 正常結束. 同一 APK 的原有 Binder 套件另行通過 32/32. 單獨記錄 4 KiB 核心映射, 保留早期工具執行結果並清理本輪裝置; 原生位元組, 正式支援範圍及 Release 門檻不變
* `優化` 補齊 API 29/32 原生 x86_64 / 4 KiB 驗證: 各兩輪新增 Binder 32/32 與未改動的應用程式探針 100/100, 完成現有 Binder 套件的 API 28-32 x86 版本涵蓋. 新增拒絕原始報告/原始碼/清理紀錄不一致的封存工具; 保留歷史證據, ARM64 API 32 和 Release 門檻仍未完成, 僅關閉本輪啟動的兩台 AVD
* `優化` 新增獨立套件名稱的可選 test-only 實驗外掛, 重用正式服務及完整 8 項 Binder 測試套件驗證鎖定的九補丁 Bun: 九個原生環境各兩輪全部通過 (144/144), 包含 ARM64 16 KiB; 保存 APK/原始碼繫結與清理證據, 不擴大穩定版支援範圍
* `優化` 在不改變執行階段位元組和原 24 項探針的前提下, 新增內部 lchmod/fchmodat2 固定離線 CLI 探針: 含 ARM64 16 KiB 的六個原生環境各兩輪 25/25, 合計 300/300. 驗證權限修改, 重複連結, 不跟隨符號連結, 被忽略的 EIO 及 SIGSYS 路徑觸達與有界執行緒回收; 保留早期夾具失敗, 解除安裝測試套件並關閉本輪 AVD. 完整實驗 Binder 與 Release 閘門仍未完成
* `優化` 在 Samsung 原生 ARM64 / API 36 / 16 KiB 使用相同 APK 和未改動的 24 項套件驗證九補丁實驗 Bun: 兩輪 48/48, 全部 48 項路徑斷言通過, 12 次越界請求均拒絕測試哨兵; 測試套件解除安裝後 UID 處理程序為零, 未啟動或關閉 AVD. 完整實驗 Binder, Release 和 x86_64 16 KiB 門檻仍未完成
* `優化` 建置階段校驗 64 位原生函式庫的 16 KB 頁面大小對齊, 檢查 manifest 契約並輸出 JSON 報告
* `相依性` 將線上 platform-versions 外掛與儲存庫要求的 1.8.0 對齊, 保持 native-alignment 外掛不變
* `相依性` 將 compileSdk 提升到 37, 以便使用 AutoJs6 宿主 build 5280 的共享 bun-runtime-api AAR (其 AAR 中繼資料要求編譯 SDK 37); minSdk 33 與 targetSdk 36 不變

# v0.2.1

###### 2026/09/10

* `提示` 尚未發布的開發快照; 正式外掛程式仍要求 Android 13 (API 33) 或更新版本
* `修復` 以鎖定的 MIT FD 相對路徑替代方案保留 openat2 無法使用時的實驗靜態目錄服務: 固定路徑元件, 解析根內連結, 拒絕根外與魔術連結, 限定走訪並管理錯誤和 FD 所有權; 不變更一般 Bun.file/node:fs 存取, 官方執行階段位元組或 Android 13 最低需求
* `修復` 透過鎖定的 MIT 修補程式修正實驗執行階段 Linux spawn FD 回退: 使用固定堆疊緩衝區與原始 syscall 列舉實際描述元, 涵蓋降低軟/硬限制前已開啟及超過舊 65536 上界的 FD, 隔離不完整時在 exec 前受控失敗; 新增 vfork/exec, 錯誤, 符號與舊實作對照回歸, 不變更官方 Bun payload 或 Android 13 下限
* `修復` 以鎖定的 MIT 補丁修正實驗 Bun 的啟動 CLOEXEC 備援路徑: 列舉實際開啟的描述元而不限制 fd 編號, 保留 fd 0-3, 標記未完成則明確結束; 新增原生錯誤/邊界測試, 分離建置輸入驗證與執行階段驗收, 不更動正式 runtime 或 Android 13 最低需求
* `修復` 修正正式外掛在逾時, 取消和輸出超限時的處理程序回收: 使用摘要鎖定的唯讀監督器, 將被忽略的 SIGTERM 升級為 SIGKILL, 等待直接 Bun 子處理程序結束並保留待排空的輸出; Bun 1.4.0 和 Android 13 最低需求不變
* `修復` 從原始檔編譯共用 SupervisedProcess 並封裝鎖定監督器, 修正 patched Bun 獨立探針的終止路徑; schema 2 建置紀錄綁定原始碼, 工具鏈與 helper 位元組, 輸出讀取器保持至終止後才關閉
* `優化` 驗證目錄替代方案修正: 雙 ABI 各兩輪乾淨建置逐位元組一致, 五個原生 4 KiB 環境依原 24 項斷言各兩輪通過 (240/240), 原先失敗的 60 項越界斷言全部拒絕哨兵且一般目錄服務保留. GCC/Clang 與 GCC ASan/UBSan 測試通過, 測試套件及本輪 AVD 已清理. 舊失敗記錄不改寫; 新版原生 ARM64 16 KiB, 完整 Binder 與 Release 門檻仍待完成
* `優化` 先前失敗基準 (a260ef308): 不改實驗執行階段, 新增第 24 項 openat2 目錄約束探針: 五個原生 4 KiB 環境各兩輪 23/24. 原 230 項觀測通過, 新增 10 次失敗記錄相對/絕對/魔術連結讀取設定根外合成測試哨兵共 60 次. 不放寬斷言, 如實封存失敗門檻; 無當機, 停滯或測試 UID 程序殘留, 本輪 AVD 已關閉. 原生修正仍未實施
* `優化` 修正 fchmodat2 原始碼稽核: 內部 sys::lchmod 使用大寫 SYS_FCHMODAT2, Android node:fs 的兩個公開 lchmod 匯出在十輪中均不存在. 未執行套件執行檔連結流程的內部回退或相依套件安裝; 保留歷史報告, 實驗散布繼續阻斷
* `優化` 不改實驗執行階段位元組, 將 syscall 探針擴為 23 項: 五個原生 4 KiB 環境各兩輪通過 (230/230), 包含 60 次 raw TRAP→ENOSYS 及 16 次 EIO 對照證明呼叫路徑後的複製/等待回退; 明確排除四次 API 28 核心/政策門控觀測的分支觸達結論, 保留原有全部斷言與歷史證據, 清理測試套件和本輪 AVD. 完整 syscall/Binder 與新夾具原生 16 KiB 驗收仍未完成
* `優化` 在六個原生環境驗證 spawn 修復: arm64 API 28/31/33/35 與 x86_64 API 33 (4 KiB), 以及三星 arm64 API 36 (16 KiB) 均以不放寬斷言的 20 項探針完成兩輪 20/20, 合計 240/240; 雙 ABI 各兩輪乾淨建置一致, 36 次強制回收全部通過, 測試套件已移除且本輪 AVD 已關閉. 舊失敗紀錄保留, 完整實驗 Binder 與 Release 門檻仍待完成
* `優化` 在 Samsung Remote Test Lab SM-A566B (API 36) 完成原生 ARM64 16 KiB 執行驗證: 官方 Bun 與鎖定監督器組成的 v0.2.1 開發版 arm64-only APK 兩輪通過全部 8 項 Binder 測試, 包含程序重啟, 安裝後摘要及 10 次強制生命週期回收; 封存原始碼/APK/記錄綁定並解除安裝測試套件, 最終 Release 與 x86_64 門檻仍獨立保留
* `優化` 先前失敗基線 (c240d6c68): 在同一原生 ARM64 16 KiB 實體裝置記錄未更動實驗 runtime 的兩輪 19/20: 原生 close_range, 啟動標記和生命週期通過, 已知 forced-TRAP 降低 RLIMIT_NOFILE 後的 spawn fd 繼承缺陷仍存在; 保留兩次失敗, 不宣稱完整實驗 Binder 或 runtime 驗收通過
* `優化` 先前失敗基線 (c240d6c68): 新增降低 RLIMIT_NOFILE 的原生/TRAP 對照, 實驗探針擴至 20 項: API 28/31/33/35 四台原生 arm64 實體裝置各兩輪 18/20, API 33 原生 x86_64 AVD 各兩輪 19/20, 均為 4 KiB 頁. 原有 180 次觀測仍通過; 新增 18 次失敗證明 soft limit 降至 128 後兩種 spawn API 均繼承 fd 256. 封存失敗, 限制還原及清理證據, 不更動 runtime 位元組或宣稱缺陷已修正
* `優化` 補充 x64 Windows 的 ARM64 16 KiB 環境指南: VMware/WSL 本身不能提供原生 ARM64 Android, 區分全系統軟體模擬與原生執行, 建議優先確認 Samsung 遠端 16 KiB 實體裝置及 RDB/ADB 的可用性和權限, 不據此宣稱新增裝置驗收通過
* `優化` 先前 18 項基準: 新增 5 項 FD/SIGSYS 專項探針並完成啟動修正複測: API 28/31/33/35 四台原生 arm64 實體裝置及 API 33 原生 x86_64 AVD 各兩輪均為 18/18, 合計 180/180; 雙 ABI 各兩次乾淨建置逐位元組一致. 保留原 17/18 失敗報告, 不更動正式 runtime 和 Android 13 最低需求; 完整實驗 Binder 與原生 16 KB 驗證仍待完成
* `優化` 將監督器原始碼, 固定 NDK 建置說明和各 ABI 摘要綁定至 schema 2 對應原始碼 manifest, 精確驗證原始碼壓縮檔內的檔案, 不改動已發布的 v0.2.0 資產
* `優化` 為可重現的 patched Bun 新增獨立 test-only APK 建置器及明確指定裝置的執行工具, 核對原始碼/APK/runtime 精確摘要, 使用暫時測試簽章, 輸出有界的機器可讀報告
* `優化` API 28, 31, 33, 35 原生 arm64 實體裝置各兩輪通過全部 13 項應用程式處理程序探針; 24 次忽略 SIGTERM 的逾時, 輸出超限與就緒後取消均確認子處理程序及監督器結束, 工作目錄刪除. 保留原 10/12 失敗報告, 不宣稱完整實驗 Binder 通過或擴大 Android 支援範圍
* `優化` 封存已發布 v0.2.0 的 APK/對應原始碼資產驗證及最終簽署套件裝置驗收證據, 不改寫已發布標籤, 不擴大 Android 或 16 KB 相容性聲明
* `相依性` 將線上建置外掛程式 autojs6-platform-versions 從 1.7.3 升級至 1.7.4, 並同步儲存庫規則中的版本要求

# v0.2.0

###### 2026/09/08

* `提示` 本版本將最低系統要求從 Android 14 降至 Android 13 (API 33); Android 9 到 12L (API 28 到 32) 仍不受支援, 需等待補丁版 Bun runtime 通過可攜性驗證
* `修復` 強化 Release 資產驗證: 將 WebKit 封存檔的大小和 SHA-256 直接與鎖定值比較, 並相容 apksigner 的不同憑證輸出格式
* `修復` 不再按 ABI 表的遍歷順序猜測已安裝 runtime, 改用鎖定 payload 的 SHA-256 識別實際 ABI; prewarm 還會執行最小 JavaScript smoke test, 在使用者 script 啟動前拒絕無法執行的 runtime
* `修復` 當 Android 使用超過 4 KiB 的頁面時, 在啟動 process 前拒絕已知不相容的官方 x86_64 runtime; 已將故障收斂到 pinned JavaScriptCore 的 4 KiB page-size ceiling, 以有界診斷取代確定性的 Bun abort
* `優化` 降低最低系統要求: 繼續使用固定的官方 Bun 1.4.0 Android payload, 將支援下限從 Android 14 (API 34) 放寬至 Android 13 (API 33), 涵蓋更多裝置
* `優化` 查明低版本無法使用的根本原因: Android 13 起系統 seccomp 放行 Bun 呼叫的 raw `close_range` syscall, 而 API 31 實機失敗證明 API 28 到 32 需要修改 Bun 本身, 僅修改 manifest 無法解決
* `優化` 為未來支援 Android 9+ 打好基礎: 建立可精確重放的 Bun 原始碼補丁方案 (6 個補丁) 並鎖定建置輸入 (固定 NDK 與容器, 22 個 Android release 活躍相依性); 此工作建立獨立實驗線, 不會變更目前安裝套件中的官方 runtime
* `優化` 加強安裝套件品質檢查: 每個 Debug 和 Release APK 均驗證 16 KB ZIP alignment, 精確 ABI 內容以及固定 Bun payload 的大小與 SHA-256, 並在 Android 13 測試裝置上核對已安裝的 payload 位元組
* `優化` 強化供應鏈: 鎖定 19 個 Bun source archive 與 17 個工具鏈下載檔的精確位元組, 盤點 181 個 Cargo 和 172 個 Bun registry integrity 條目, 新增拒絕覆寫的 materializer 和受 `buildReady` 閘門保護的雙 ABI 建置預檢
* `優化` 擴充可複製執行的範例庫: 新增附有註解的網路 fetch, 私人工作目錄檔案讀寫, stdout/stderr 串流輸出和更完整的 TypeScript 型別範例; 文件門禁會檢查首行 `"bun";` 指令以及單一原始碼和禁止安裝依賴的邊界
* `優化` 在強制 PAGE_SIZE=16384 的 Android 16 (API 36) AVD 驗證 16 KB 執行: `arm64-v8a` 單 ABI APK 經 `libndk_translation` 完整通過 5 項 Binder instrumentation, 但原生 `x86_64` payload 連最小 script 也會以 exit code 134 中止, 因此仍不聲稱普遍支援 16 KB
* `優化` 完成 Android 9+ 實驗建置供應鏈的 Cargo 部分: 鎖定並實際物化全部 181 個 crates.io archive (26,354,160 bytes), 產生附逐檔 checksum 的 directory source, 並證明固定 Cargo 可在空的 `CARGO_HOME` 下以 `--locked --offline` 讀取完整 Bun workspace; 此結果僅涵蓋 Cargo 輸入, 本身不會完成其他建置輸入的閉包
* `優化` 完成該供應鏈的 Bun registry 部分: 將 172 個 lock reference 解析為 Linux x64 的 125 個唯一 npm archive (31,498,870 bytes), 僅從已鎖定 tarball 重建最小 cache, 並在停用網路且 cache 唯讀的固定 Ubuntu container 中通過全部三次 frozen install; `esbuild@0.21.5` 是唯一包含受信任 postinstall 的相依套件
* `優化` 完成 patched runtime 的可重現建置門禁但不隨套件散布: 將 155 個主機 `.deb` archive (422,223,096 bytes) 鎖定為可重複產生的 OCI image, 把 Cargo 閉包擴展至 206 個唯一 archive, 對兩個 64 位 ABI 各執行兩次停網全新建置並取得逐位元組相同結果, 再鎖定純 Node ELF 稽核; API 28 與 31 的直接 shell 探針已通過, APK 與應用程式處理程序門仍未完成
* `優化` 實作可驗證的對應原始碼 Release assets: 原始碼與 APK 分開但置於同一 Release, 封裝精確 Bun/WebKit/JSC, 19 個 native, 206 個 Cargo, 125 個 npm source archive 以及 patch, build/relink 說明與公開授權聲明; 大型檔案按 1.9 GB 分片, 用 machine-readable manifest 和 SHA256SUMS 綁定 APK/runtime/source 位元組, 僅在 GitHub SHA-256 全部相符後公開 draft; 此結果表示自動化技術驗證, 不聲稱法律核准
* `相依性` 新增 Kotlin Parcelize runtime, 確保 Release 版 R8 保留共用的 Parcelable contract class

# v0.1.0

###### 2026/09/01

* `提示` 首個版本: 每次執行一個獨立腳本檔案, 暫不提供 AutoJs6 內建函數, Java bridge, 多檔案專案和相對路徑匯入
* `新增` 新增獨立 `bun` 引擎: 在腳本第一行寫上 `"bun";` 即可用官方 Bun 1.4.0 Android executable 執行 JavaScript 和 TypeScript, 實際命令為 `bun run --no-install <source>`, 不會自動安裝相依套件
* `新增` 即時回傳執行輸出: stdout 和 stderr 透過有界 oneway Binder callback 分塊串流回傳, 最終結果只回報狀態和診斷資訊, 不攜帶完整輸出流
* `新增` 執行可控: 腳本在隔離的 `:bun_runtime` 插件行程中執行, 支援顯式取消, 60 秒預設逾時, runtime 資訊查詢和 prewarming
* `新增` 提供 `arm64-v8a` 和 baseline `x86_64` 官方 64 位元 Android payload, 以及單 ABI 和 `universal` 安裝套件
* `新增` 提供完整插件體驗: 插件探索, 受權限保護的啟用 (Wake), 完整 PluginInfo metadata 和 10 種語言的使用者文件
* `優化` 採用版本化 Binder contract, 透過 ParcelFileDescriptor 傳輸原始碼, 原始碼上限 16 MiB, 合併輸出上限 8 MiB
* `優化` 從 Android 唯讀 native library 目錄啟動 Bun, 並校驗固定 release archive 和打包 binary 的大小, SHA-256 與 ELF 屬性
* `優化` 驗證兩個打包 executable 的 PT_LOAD alignment 均不低於 16 KB, 同時如實說明尚未完成真實 16 KB Android 環境測試
* `優化` 由經過校驗的 JSON 文案源產生 README, 插件中心說明和內建更新日誌, 並加入建置, Markdown 和 runtime artifact 的 CI 檢查
* `優化` 將最低版本暫定為 Android 14 (API 34): API 31 實機上 Bun 的 `close_range` syscall 被 seccomp 以 `SIGSYS` 終止, 一台 Sony API 33 裝置雖意外通過但不足以證明可攜性, API 35 實機 JS 和 TS Binder 往返測試已通過
