Bun Runtime 讓 AutoJs6 使用 Bun 1.4.0 引擎運行 JavaScript 與 TypeScript: 以 `"bun";` 開頭的文件在本插件的獨立進程中執行, TypeScript 無需編譯即可運行, `fetch` 等 Bun 內建 API 可以直接使用. 腳本還可以通過宿主客戶端調用經過授權的 AutoJs6 能力.

### 開始使用

1. 確認 AutoJs6 插件中心裏本插件已啟用.
2. 在 JavaScript 或 TypeScript 文件的第一行單獨寫上 `"bun";`, 然後在 AutoJs6 中照常運行該文件.
3. 腳本需要使用 AutoJs6 的能力 (例如截圖, 文件, 無障礙) 時, 在插件中心打開本插件的設置, 在 "Bun 能力橋" 中開啟對應的開關.

### 主要功能

- **Bun 引擎**: 使用官方 Bun 1.4.0 Android 可執行文件, 支持現代 JavaScript, TypeScript 與 Bun 內建 API.
- **AutoJs6 能力**: 通過宿主客戶端使用 toast, 圖像與截圖, 錄屏, 文件與存儲, 無障礙, 剪貼板等 AutoJs6 能力, 每項能力在 "Bun 能力橋" 中單獨授權.
- **獨立進程**: 每個腳本在本插件的獨立進程中運行, 可以隨時停止, 超時自動結束, 出錯不影響 AutoJs6.

### 在腳本中使用

第一行的 `"bun";` 表示由本插件執行, TypeScript 文件同樣適用:

```js
"bun";

console.log(`Bun ${Bun.version}`, process.platform);
const hash = new Bun.CryptoHasher("sha256").update("AutoJs6").digest("hex");
console.log(hash);
```

使用 AutoJs6 的能力時, 從環境變量給出的路徑加載宿主客戶端. 調用返回 Promise, 對應能力須已在 "Bun 能力橋" 中開啟:

```js
"bun";

const sdk = await import(process.env.AUTOJS6_HOST_CLIENT_MODULE);
const host = await sdk.createHostClient();

console.log(host.capabilities);
await host.toast("Hello from Bun");
```

- Bun 腳本中沒有 AutoJs6 的全局函數 (例如 `click()`, `images`); 一律通過 `host` 調用, 可以先用 `host.hasCapability(name)` 檢查能力是否可用.
- 本插件不會在設備上安裝 npm 依賴. 需要第三方庫時, 可以先在電腦上用 `bun build` 把腳本與純 JavaScript 依賴打包為單個文件.

### 運行要求

- Android 13 或更高版本, AutoJs6 6.8.0 或更高版本; 支持 arm64-v8a 與 x86_64 設備.
- pdf, xlsx, camera 等能力需要 AutoJs6 6.8.1 或更高版本, 部分能力還需要安裝提供該功能的插件.
- 截圖, 錄音, 無障礙等能力除 "Bun 能力橋" 的開關外, 還需要 Android 的相應授權.
- Android 17 及以上, 啟用本插件前需要在 "本地網絡存取" 提示中為本插件允許附近的裝置.

### 常見問題

**腳本中 `host` 的調用被拒絕的原因**

該能力在 "Bun 能力橋" 中沒有開啟, 或當前 AutoJs6 版本不支持. 開啟後從下一次運行起生效.

**能否導入項目中的其他文件**

可以. 腳本位於帶 `project.json` 或 `package.json` 的項目中時, 可以用相對路徑導入項目內的文件; 單獨的腳本文件只傳輸這一個文件.

**運行出錯時的處理**

- 如果 Bun Runtime 未啟動或未啟用, 請在 AutoJs6 的外掛中心授權並啟用外掛; 如果主程式顯示啟動操作, 請執行啟動.
- 官方外掛需要 Android 13 (API 33) 或更新版本. Android 9 至 12L 無法執行; 降低資訊清單中的版本要求不會使執行環境相容.
- `TIMEOUT`: Bun 執行逾時. 請縮短工作, 或在允許範圍內調整執行逾時時間.
- `OUTPUT_LIMIT`: Bun 輸出超過設定的位元組上限. 請減少 stdout 和 stderr 輸出後重新執行指令碼.
- `RUNTIME_UNAVAILABLE`: Bun Runtime 無法使用. 請檢查裝置相容性; 如外掛檔案不完整, 請重新安裝外掛.

宿主客戶端的全部能力見 [AutoJs6 文檔 > 運行時 API (Runtime APIs)](https://supermonster003.github.io/AutoJs6-Documentation/#/runtimeApis), 其他信息見 [項目主頁](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime).
