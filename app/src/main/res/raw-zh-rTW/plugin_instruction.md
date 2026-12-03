Bun Runtime 讓 AutoJs6 使用 Bun 1.4.0 引擎執行 JavaScript 與 TypeScript: 以 `"bun";` 開頭的檔案在本外掛的獨立行程中執行, TypeScript 無需編譯即可執行, `fetch` 等 Bun 內建 API 可以直接使用. 指令碼還可以透過宿主用戶端呼叫經過授權的 AutoJs6 能力.

### 開始使用

1. 確認 AutoJs6 外掛中心裡本外掛已啟用.
2. 在 JavaScript 或 TypeScript 檔案的第一行單獨寫上 `"bun";`, 然後在 AutoJs6 中照常執行該檔案.
3. 指令碼需要使用 AutoJs6 的能力 (例如截圖, 檔案, 無障礙) 時, 在外掛中心開啟本外掛的設定, 在 "Bun 能力橋" 中開啟對應的開關.

### 主要功能

- **Bun 引擎**: 使用官方 Bun 1.4.0 Android 可執行檔, 支援現代 JavaScript, TypeScript 與 Bun 內建 API.
- **AutoJs6 能力**: 透過宿主用戶端使用 toast, 影像與截圖, 螢幕錄影, 檔案與儲存, 無障礙, 剪貼簿等 AutoJs6 能力, 每項能力在 "Bun 能力橋" 中單獨授權.
- **獨立行程**: 每個指令碼在本外掛的獨立行程中執行, 可以隨時停止, 逾時自動結束, 出錯不影響 AutoJs6.

### 在指令碼中使用

第一行的 `"bun";` 表示由本外掛執行, TypeScript 檔案同樣適用:

```js
"bun";

console.log(`Bun ${Bun.version}`, process.platform);
const hash = new Bun.CryptoHasher("sha256").update("AutoJs6").digest("hex");
console.log(hash);
```

使用 AutoJs6 的能力時, 從環境變數給出的路徑載入宿主用戶端. 呼叫回傳 Promise, 對應能力須已在 "Bun 能力橋" 中開啟:

```js
"bun";

const sdk = await import(process.env.AUTOJS6_HOST_CLIENT_MODULE);
const host = await sdk.createHostClient();

console.log(host.capabilities);
await host.toast("Hello from Bun");
```

- Bun 指令碼中沒有 AutoJs6 的全域函式 (例如 `click()`, `images`); 一律透過 `host` 呼叫, 可以先用 `host.hasCapability(name)` 檢查能力是否可用.
- 本外掛不會在裝置上安裝 npm 相依套件. 需要第三方函式庫時, 可以先在電腦上用 `bun build` 把指令碼與純 JavaScript 相依套件打包為單一檔案.

### 執行需求

- Android 13 或更高版本, AutoJs6 6.8.0 或更高版本; 支援 arm64-v8a 與 x86_64 裝置.
- pdf, xlsx, camera 等能力需要 AutoJs6 6.8.1 或更高版本, 部分能力還需要安裝提供該功能的外掛.
- 截圖, 錄音, 無障礙等能力除 "Bun 能力橋" 的開關外, 還需要 Android 的相應授權.
- Android 17 以上, 啟用本外掛前需要在 "本機網路存取" 提示中為本外掛允許鄰近裝置.

### 常見問題

**指令碼中 `host` 的呼叫被拒絕的原因**

該能力在 "Bun 能力橋" 中沒有開啟, 或目前的 AutoJs6 版本不支援. 開啟後從下一次執行起生效.

**能否匯入專案中的其他檔案**

可以. 指令碼位於帶有 `project.json` 或 `package.json` 的專案中時, 可以用相對路徑匯入專案內的檔案; 單獨的指令碼檔案只傳輸這一個檔案.

**執行出錯時的處理**

- 如果 Bun Runtime 尚未啟動或啟用, 請在 AutoJs6 的外掛程式中心授權並啟用外掛程式; 如果主程式顯示啟動操作, 請執行啟動.
- 官方外掛程式需要 Android 13 (API 33) 或更新版本. Android 9 至 12L 無法執行; 降低資訊清單中的版本要求不會使執行階段相容.
- `TIMEOUT`: Bun 執行逾時. 請縮短工作, 或在允許範圍內調整執行逾時時間.
- `OUTPUT_LIMIT`: Bun 輸出超過設定的位元組上限. 請減少 stdout 和 stderr 輸出後重新執行指令碼.
- `RUNTIME_UNAVAILABLE`: Bun Runtime 無法使用. 請檢查裝置相容性; 如外掛程式檔案不完整, 請重新安裝外掛程式.

宿主用戶端的全部能力見 [AutoJs6 文件 > 執行環境 API (Runtime APIs)](https://supermonster003.github.io/AutoJs6-Documentation/#/runtimeApis), 其他資訊見 [專案主頁](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime).
