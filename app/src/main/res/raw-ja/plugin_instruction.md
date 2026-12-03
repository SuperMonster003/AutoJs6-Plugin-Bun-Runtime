Bun Runtime は AutoJs6 で Bun 1.4.0 エンジンを使って JavaScript と TypeScript を実行できるようにします. `"bun";` で始まるファイルは本プラグインの独立したプロセスで実行され, TypeScript はコンパイルなしで動き, `fetch` などの Bun 組み込み API をそのまま使えます. スクリプトはホストクライアントを通じて許可された AutoJs6 の機能も呼び出せます.

### はじめに

1. AutoJs6 のプラグインセンターで本プラグインが有効になっていることを確認します.
2. JavaScript または TypeScript ファイルの 1 行目に `"bun";` だけを書き, AutoJs6 でいつも通りファイルを実行します.
3. スクリプトが AutoJs6 の機能 (例えばスクリーンショット, ファイル, ユーザー補助) を使う場合は, プラグインセンターで本プラグインの設定を開き, "Bun 機能ブリッジ" で該当するスイッチをオンにします.

### 主な機能

- **Bun エンジン**: 公式の Bun 1.4.0 Android 実行ファイルを使い, 最新の JavaScript, TypeScript, Bun の組み込み API に対応します.
- **AutoJs6 の機能**: ホストクライアントを通じて toast, 画像とスクリーンショット, 画面録画, ファイルとストレージ, ユーザー補助, クリップボードなどの AutoJs6 の機能を使えます. 各機能は "Bun 機能ブリッジ" で個別に許可します.
- **独立したプロセス**: 各スクリプトは本プラグイン自身のプロセスで実行され, いつでも停止でき, タイムアウトすると自動的に終了し, エラーは AutoJs6 に影響しません.

### スクリプトでの使い方

1 行目の `"bun";` で本プラグインが実行することを示します. TypeScript ファイルでも同じです:

```js
"bun";

console.log(`Bun ${Bun.version}`, process.platform);
const hash = new Bun.CryptoHasher("sha256").update("AutoJs6").digest("hex");
console.log(hash);
```

AutoJs6 の機能を使うときは, 環境変数が示すパスからホストクライアントを読み込みます. 呼び出しは Promise を返し, 該当する機能が "Bun 機能ブリッジ" でオンになっている必要があります:

```js
"bun";

const sdk = await import(process.env.AUTOJS6_HOST_CLIENT_MODULE);
const host = await sdk.createHostClient();

console.log(host.capabilities);
await host.toast("Hello from Bun");
```

- Bun スクリプトには AutoJs6 のグローバル関数 (例えば `click()`, `images`) はありません. 常に `host` を通じて呼び出し, 必要に応じて `host.hasCapability(name)` で機能が使えるか確認します.
- 本プラグインはデバイス上で npm の依存関係をインストールしません. サードパーティのライブラリが必要な場合は, 先にパソコンで `bun build` を使ってスクリプトと純粋な JavaScript の依存関係を 1 つのファイルにまとめます.

### 動作要件

- Android 13 以降, AutoJs6 6.8.0 以降. arm64-v8a と x86_64 のデバイスに対応します.
- pdf, xlsx, camera などの機能には AutoJs6 6.8.1 以降が必要で, 一部はその機能を提供するプラグインも必要です.
- スクリーンショット, 録音, ユーザー補助などの機能には, "Bun 機能ブリッジ" のスイッチに加えて Android の該当する許可も必要です.
- Android 17 以降では, 本プラグインを有効にする前に "ローカルネットワークへのアクセス" の案内で本プラグインに付近のデバイスを許可する必要があります.

### よくある質問

**スクリプトで `host` の呼び出しが拒否される理由**

その機能が "Bun 機能ブリッジ" でオンになっていないか, インストールされている AutoJs6 が対応していません. オンにすると次回の実行から適用されます.

**プロジェクト内の他のファイルのインポート**

可能です. `project.json` または `package.json` のあるプロジェクト内のスクリプトは, 相対パスでプロジェクト内のファイルをインポートできます. 単独のスクリプトファイルはそのファイルだけが送られます.

**実行時エラーの対処**

- Bun Runtime が起動または有効化されていない場合は, AutoJs6 のプラグインセンターでプラグインを承認して有効化し, ホストに起動操作が表示されていれば実行してください.
- 公式プラグインには Android 13 (API 33) 以降が必要です. Android 9 から 12L では実行できません. マニフェストの要件を下げてもランタイムの互換性は得られません.
- `TIMEOUT`: Bun の実行がタイムアウトしました. タスクを短くするか, 許容範囲内で実行の制限時間を調整してください.
- `OUTPUT_LIMIT`: Bun の出力が設定されたバイト数の上限を超えました. stdout と stderr の出力を減らして, スクリプトを再実行してください.
- `RUNTIME_UNAVAILABLE`: Bun Runtime を利用できません. デバイスの互換性を確認し, ファイルが不足している場合はプラグインを再インストールしてください.

ホストクライアントのすべての機能は [AutoJs6 ドキュメント > ランタイム API (Runtime APIs)](https://supermonster003.github.io/AutoJs6-Documentation/#/runtimeApis) を, その他の情報は [プロジェクトページ](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime) を参照してください.
