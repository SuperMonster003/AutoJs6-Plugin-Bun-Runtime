<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <img src="https://bun.sh/logo.svg" alt="Bun Runtime" border="0" width="128" />
  </p>

  <p>独立した Android プロセスで Bun エンジンを使って JavaScript と TypeScript を実行します</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=534BAE&label=License"/></a>
  </p>
</div>

******

### 言語

******

現在の README.md は次の言語に対応しています:

- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-en.md)
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ar.md)
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-es.md)
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-fr.md)
- 日本語 [ja] # 現在
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ru.md)
- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hans.md)
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-TW.md)

******

### 概要

******

Bun Runtime は, AutoJs6 に新しい選択肢となるモダンなスクリプトエンジン [Bun](https://bun.sh/) を追加する独立プラグインです. インストールして有効化した後, JavaScript または TypeScript ファイルの 1 行目に `"bun";` と書くだけで, そのファイルは内蔵の Rhino エンジンではなく本物の Bun 1.4.0 エンジンで実行されます. モダンな JavaScript 構文, TypeScript, `fetch` などの Bun 内蔵 API を Android 端末上で直接利用できます.

仕組みはシンプルです. AutoJs6 がスクリプト内容をプラグインへ送り, プラグインは専用の独立プロセスで公式 Bun Android executable を起動してスクリプトを実行し, 出力と実行結果をリアルタイムで AutoJs6 コンソールへ返します. これは正真正銘の Bun であり, Rhino や Node.js の alias やエミュレーション層ではありません. Android 17 以降では, AutoJs6 プラグインセンターで有効にする前に, このプラグインに付近のデバイスへのアクセスを許可してください. プラグインの設定ページでもローカルネットワーク権限を管理できます. 未許可の場合は無効のままとなり, 自動起動は通知せずにスキップされます. この権限はプラグインに属し, AutoJs6 の権限とは独立しています.

******

### インストールと使用方法

******

1. 環境を準備: Android 13 (API 33) 以降の端末に AutoJs6 build 5278 (6.8.0) 以降をインストールします.
2. プラグインをインストール: [Releases](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases) から端末に合う APK をダウンロードしてインストールします. 多くのスマートフォンとタブレットは `arm64-v8a`, emulator や x86_64 端末は `x86_64`, 不明な場合は `universal` (少し大きいが両対応) を選びます.
3. プラグインを有効化: AutoJs6 の plugin center を開いて Bun Runtime を有効にします. インストール直後に停止中と表示される場合は, ホストに表示される `有効化` action を使用します.
4. スクリプトを実行: JavaScript または TypeScript ファイルの 1 行目に `"bun";` を単独で書き (引用符とセミコロンを含む), あとは通常どおり AutoJs6 から実行します.

> プロジェクトファイルにはワークスペースアーカイブを交渉するホストが必要です. 対応時は project.json/package.json 以下のスクリプトで相対インポートを使えます. それ以外は単一ソースのスナップショットのみ転送されます. 依存関係は自動インストールされません (--no-install).

******

### クイックスタート

******

次の内容をスクリプトファイルとして保存して実行すると, Bun エンジンが実行を引き継いだことを確認できます:

```javascript
"bun";

console.log(`Bun ${Bun.version}`);
console.log(process.platform);
```

正常に動作していれば, 出力の 1 行目は `Bun 1.4.0`, 2 行目は `android` です.

TypeScript ファイルも事前コンパイルや追加設定なしでそのまま実行できます:

```typescript
"bun";

type Greeting = { name: string };
const greeting: Greeting = { name: "AutoJs6" };
console.log(`Hello, ${greeting.name} from Bun ${Bun.version}`);
```

ネットワークリクエスト, プライベートワークスペースでのファイル入出力, stdout/stderr, TypeScript の型を扱うコメント付きのコピー実行可能な例は [samples/](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/tree/master/samples) にあります. すべての例は現在の単一ソースと `--no-install` の境界内で動作します.

******

### 機能

******

- 本物の Bun エンジン: スクリプトは公式 Bun 1.4.0 Android executable が直接実行します. トランスパイルは行わず, 他の AutoJs6 エンジンへ転送することもありません.
- TypeScript がすぐ使える: TS ファイルはコンパイルや追加設定なしでそのまま実行できます. モダンな JavaScript 構文, 単一ファイル内の ESM 構文, 固定 Android build で利用できる Bun API も使えます.
- 実行状況がわかりやすい: `console.log` などの出力はリアルタイムで AutoJs6 コンソールへ届き, 終了時には exit status, 所要時間, timeout や cancel の有無が報告されます.
- 安定して制御できる: 各スクリプトは隔離されたプラグインプロセスで動作し, いつでも cancel でき, timeout で自動終了します. スクリプトが異常でも AutoJs6 本体には影響しません.
- エンジンの出所を検証可能: 同梱の Bun executable は公式 release とバイト単位で一致し, tag, commit, size, SHA-256, ELF 属性が build と CI で強制検証されます.
- 完全なローカライズ: plugin metadata, plugin center の説明, README, changelog を 10 言語で提供し, すべて検証済みの 1 つの文案 source から生成します.
- ホストクライアントで OpenCC 変換と一般的な画像 API を提供, ピクセル取得, エンコード, 変換, 色検索と実行ごとの画像解放に対応; ホスト画像ファイルへのアクセスは個別許可で初期状態では無効.
- Bun が個別許可による画面キャプチャ, Android の同意, タイムアウト/キャンセル時の解放と再申請に対応.
- Bun screenRecorder が H.264 MP4 録画, マイク/アプリ再生/ミックスの AAC 音声と録画中の画面取得に対応し, 個別の音声許可とキャンセル時の削除を提供.
- Bun のユーザー補助, アプリ操作, クリップボード API を Node.js の対応インターフェースに合わせ, 個別の許可とパッケージ化アプリに対応.
- Bun ファイルと永続ストレージ API. 個別のホストファイル権限と Node.js ストレージの共有に対応.
- Node.js Worker と Bun の database/sqlite API. パラメーター付きクエリ, トランザクション, 永続化に対応.
- Bun と Node.js Worker のセンサー取得と購読 API, キャンセルとリスナーの自動解放.
- Bun, Node.js と Worker のホスト Shell API, ストリーム入出力, Shizuku 許可とプロセス解放.

******

### 現在の制限

******

- プロジェクトファイルにはワークスペースアーカイブを交渉するホストが必要です. 対応時は project.json/package.json 以下のスクリプトで相対インポートを使えます. それ以外は単一ソースのスナップショットのみ転送されます. 依存関係は自動インストールされません (--no-install).
- Rhino のグローバルは注入されません. 文書化されたテキスト, 画像, 画面キャプチャ, UI/Compose, WebView, 自動化のホスト API は明示的な SDK から利用します. 未記載の API と任意の Java オブジェクトは対象外です.
- Java bridge なし: Bun スクリプトは AutoJs6 プロセスの Java class や object に直接 access できません.
- 完全な Bun toolchain は保証しません: `bunx`, 端末上での executable 生成, runtime C compilation, 任意の native addon は support 対象外です.
- Security sandbox ではありません: Bun スクリプトはプラグインプロセス内で trusted code として動作し, プラグインに付与された permission を利用できます. 信頼できるスクリプトだけを実行してください.

******

### FAQ

******

#### Bun スクリプトで `click()` や `toast()` などの AutoJs6 関数が使えないのはなぜですか?

`process.env.AUTOJS6_HOST_CLIENT_MODULE` をインポートし, `createHostClient()` を待機してください. ホスト build 5572 と Bun Runtime 0.3.0 は `host.app`, `host.accessibility`, `host.clipboard` を提供します. プラグインセンターで個別に許可し, ジェスチャーには `accessibility.gesture` も許可してください. パッケージ化プロジェクトでも同じ許可を宣言します. Android のユーザー補助とクリップボードのフォアグラウンド制限は引き続き適用されます. 詳細は [Host API](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/host-api.md). Bun ファイルと永続ストレージ API. 個別のホストファイル権限と Node.js ストレージの共有に対応. (`host.files`, `host.storage`, `host.storages`; `files.control`, `storage.control`.)

#### npm パッケージは使えますか?

端末上でのインストールはできません. プラグインは常に `--no-install` で実行し, dependency をダウンロードしません. サードパーティライブラリが必要な場合は, まず PC 上で `bun build` などを使ってスクリプトと pure-JS dependency を 1 ファイルにバンドルし, そのファイルを端末で実行してください. Native addon に依存するパッケージはこの方法では使えません.

#### プロジェクト内の他のファイルを `import` できますか?

プロジェクトファイルにはワークスペースアーカイブを交渉するホストが必要です. 対応時は project.json/package.json 以下のスクリプトで相対インポートを使えます. それ以外は単一ソースのスナップショットのみ転送されます. 依存関係は自動インストールされません (--no-install).

#### 最低要件が Android 13 なのはなぜですか?

Bun は Linux の `close_range` system call (syscall 436) を呼び出しますが, Android 12L 以前の app seccomp allowlist はこれを含まないため, Bun プロセスは `SIGSYS` で強制終了します (API 31 実機で再現済み). Android 13 からはこの呼び出しが許可され, API 33 と API 35 の実機テストは成功しています. より古いバージョンの対応には Bun へのパッチが必要で, 進捗は roadmap を参照してください.

#### スクリプトが timeout したり出力が多すぎるとどうなりますか?

1 回の実行は default で 60 seconds に制限され, timeout すると Bun プロセスは終了し, 結果に timeout として記録されます. stdout と stderr の合計出力が 8 MiB を超えると, 実行は silent な切り捨てではなく出力上限 error で終了します. どちらの場合もタスクを分割するか出力量を減らしてください.

#### 16 KB page-size 端末に対応していますか?

16 KB: ELF と APK の配置チェックは成功しています. Samsung SM-A566B (Android 16 / API 36, PAGE_SIZE=16384) では, 公式 Bun を使う v0.2.1 開発版 arm64 専用 APK が変換なしで Binder 全 8 テストに 2 回とも成功しました. 以前の x86_64 AVD 上の ARM64 結果は変換経由の証拠のままです; ネイティブ x86_64 は最小スクリプトでも終了コード 134 で中止します. これは当該端末と開発版に限る証拠であり, 公開済み Release APK の検証や一般的な 16 KB 対応を意味しません.

#### どの APK をインストールすればよいですか?

多くのスマートフォンとタブレットは `arm64-v8a` を使います. Emulator や x86_64 端末は baseline `x86_64` を使ってください. 不明な場合は両方の ABI を含む `universal` をインストールします. 少し大きいですが最も確実な選択です.

#### インストールや実行の問題はどこで調べられますか?

[トラブルシューティングガイド (中国語)](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/troubleshooting.md) に最小スクリプト, 有効化, Android/ABI/ページサイズ, タイムアウト, 出力制限, インポートの確認手順と問題報告に必要な情報をまとめています.

******

### 互換性

******

- エンジン: 公式 Bun 1.4.0, tag `bun-v1.4.0`, revision `1.4.0+34cbb9a40`, commit [`34cbb9a40b4bd1bd767d134a7065e66c2432a676`](https://github.com/oven-sh/bun/commit/34cbb9a40b4bd1bd767d134a7065e66c2432a676).
- システム: Android 13 (API 33) 以降. `arm64-v8a` と baseline `x86_64` の公式 64-bit executable を提供します. Android 9 から 12L (API 28 から 32) は未対応で, 理由は上の FAQ を参照してください. API 33 と API 35 の実機テストは成功しています.
- ホスト: AutoJs6 build 5278 以降と Bun runtime contract version 1.
- 実行ごとの上限: source は 16 MiB まで, stdout と stderr の合計出力は 8 MiB まで, default timeout は 60 seconds です.
- パッケージ: single-ABI APK はサイズが小さく, 大きめの `universal` APK は対応する 2 つの ABI を含みます.
- テストの証拠: [自動生成の互換性マトリクス (中国語)](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/compatibility/MATRIX.md) に, 記録済みの各テストスイートの端末, API, ABI, ページサイズと結果を掲載しています. 公式版, 実験版, 翻訳実行, 失敗した実行はそれぞれの検証範囲を維持し, 公開済みのサポート範囲を拡大しません.

******

### 権限と整合性

******

- 個別に固定された読み取り専用の監督プロセスが, SIGTERM を無視するスクリプトも含めてタイムアウト, キャンセル, 出力上限を処理します. 対象は直接の Bun 子プロセスであり, セキュリティサンドボックスや任意の切り離された子孫プロセスの管理機構ではありません.
- Export された有効化 (Wake), info, runtime component は `org.autojs.permission.PLUGIN` で保護され, AutoJs6 側でも通常の plugin authorization check が行われます.
- スクリプト snapshot は実行ごとの private directory に置かれ, Bun executable は Android の read-only native library directory から起動されます. Writable storage へ copy してから実行することはありません.
- Repository lock は公式 release archive と APK に同梱する binary の両方を記録します. Size, SHA-256, ELF 属性に差異があれば CI が build 前に拒否します.
- Trusted Bun スクリプトが `fetch` などの network API を使えるよう, プラグインは Internet permission を宣言します. プラグインは sandbox ではないため, 信頼できるスクリプトだけを実行してください.

******

### 実行エラーと対処方法

******

メッセージはプラグインの Android 言語設定に従います. 低レベルの診断の詳細や Bun の出力は英語のままの場合があります.

- Bun Runtime が起動または有効化されていない場合は, AutoJs6 のプラグインセンターでプラグインを承認して有効化し, ホストに起動操作が表示されていれば実行してください.
- 公式プラグインには Android 13 (API 33) 以降が必要です. Android 9 から 12L では実行できません. マニフェストの要件を下げてもランタイムの互換性は得られません.
- `TIMEOUT`: Bun の実行がタイムアウトしました. タスクを短くするか, 許容範囲内で実行の制限時間を調整してください.
- `OUTPUT_LIMIT`: Bun の出力が設定されたバイト数の上限を超えました. stdout と stderr の出力を減らして, スクリプトを再実行してください.
- `RUNTIME_UNAVAILABLE`: Bun Runtime を利用できません. デバイスの互換性を確認し, ファイルが不足している場合はプラグインを再インストールしてください.

******

### プラグインインターフェース

******

このセクションは AutoJs6 host と plugin developer 向けです. 一般ユーザーは読み飛ばして構いません. 安定した identifier と limit は次のとおりです:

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

`BunRuntimeService` は action `org.autojs.plugin.bun.RUNTIME` と category `bun` で発見されます. `ParcelFileDescriptor` で source を, request で execution ID を受け取り, synchronous `runScript` call が active の間に `bun run --no-install <source>` を実行します. Stdout と stderr は oneway callback で bounded chunk としてのみ送信します. Returned terminal Bundle と `finished` event は status と diagnostic summary field だけを含み, complete output stream を含まないため, 各 Binder transaction は size limit 以下に保たれます. Service は explicit cancel と runtime prewarming に対応し, `:bun_runtime` で動作します.

16 KB: ELF と APK の配置チェックは成功しています. Samsung SM-A566B (Android 16 / API 36, PAGE_SIZE=16384) では, 公式 Bun を使う v0.2.1 開発版 arm64 専用 APK が変換なしで Binder 全 8 テストに 2 回とも成功しました. 以前の x86_64 AVD 上の ARM64 結果は変換経由の証拠のままです; ネイティブ x86_64 は最小スクリプトでも終了コード 134 で中止します. これは当該端末と開発版に限る証拠であり, 公開済み Release APK の検証や一般的な 16 KB 対応を意味しません.

******

### ロードマップ

******

Roadmap は 2 つの質問に答えます. いま何が使えるか, 次に何をするか. チェック済み項目は現在のバージョンの実際の動作を表します. 未チェック項目 (複数ファイルプロジェクト, AutoJs6 capability bridge, より広い Android バージョン対応, Bun upgrade など) は計画であり, 現在の対応を意味しません.

- [ROADMAP.md を表示](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/ROADMAP.md)

******

### リリース履歴

******

#### v0.23.0

_2026/12/05_

- `機能` host.camera を AutoJs6 スクリプトの camera モジュールと統一 (3-Prism Camera 1.0.0 以降と AutoJs6 6.8.1 以降が必要): レンズの一覧, 撮影, セッションを開いてフレームを 1 枚ずつ解析し, フラッシュ, ズーム, 露出, フォーカスを制御して結果を Promise で返す; 各フレームはコールバックの終了後に自動で回収され, 処理が追いつかない場合は新しいフレームが古いフレームを置き換えて破棄数に数えられる; 必要なのは新しい camera.control の許可のみで, フレームの解析と写真に画像の許可は不要 (写真は host.camera.recycle で回収); samples/camera-frames.bun.js でフレームごとの解析と撮影を示す
- `機能` カメラセッションが閉じると close イベントで理由 (script, host, pluginUi, cameraDisconnected, policy, error) を通知; ユーザーが 3-Prism Camera の画面でカメラを引き継いだ (pluginUi) 場合は今回の実行も終了し, AutoJs6 スクリプトと同じ動作
- `機能` host.video / host.audio を AutoJs6 スクリプトの video / audio モジュールと統一 (AutoJs6 6.8.1 以降が必要, トリミングや変換などの加工には 3-Slate Studio も必要): 画面録画と録音, メディア情報, トリミング, 結合, 速度変更, トランスコード, フレーム抽出, GIF 変換, ミックス, 字幕などのメソッドとその Async 形式はすべて Promise を返し, オプションの onProgress で進捗を受け取り, onStop は録画や録音の終了後に実行される; 新しい mediastudio.control の許可が必要で, 画面録画には screen.capture と screen.record の許可, マイク音声の録音 (audio.record を含む) には screen.record.microphone の許可, 再生音の録音には screen.capture と screen.record.playback の許可も必要
- `機能` host.speech.prepare / prepareAsync / release と host.speech.resident を AutoJs6 スクリプトの speech モジュールと統一 (AutoJs6 6.8.1 以降と, 事前読み込みと常時ウェイクワードに対応した 3-Macaw Speech が必要): prepare は音声エンジンを事前に読み込み, keepLoaded を付けるとスクリプト終了後も読み込んだまま保ち, release は保持したエンジンを返す; host.speech.resident は常時ウェイクワードとその動作を読み書きし, 常時ウェイクのオンとオフを切り替え, on('hit') で検出を受け取る; 既存の speech.control 許可で使え, 結果はすべて Promise で返り, プラグインまたは AutoJs6 が対応していない場合は FEATURE_UNAVAILABLE で拒否され, host.speech.resident.enabled は false になる
- `機能` host.pdf を AutoJs6 スクリプトの pdf モジュールと統一 (3-Paper PDF 1.0.0 以降と AutoJs6 6.8.1 以降が必要): 情報, テキスト, 目次と画像の読み取り, 検索, ページの画像へのレンダリング, ページの結合 (オプションの displayNames で各ファイルの目次タイトルを指定), 分割, 抽出, 削除, 並べ替えと回転, 画像, テキストや HTML からの PDF 作成, 暗号化と復号, ドキュメントとビューアーを開くなどのメソッドとその Async 形式はすべて Promise を返し, cancel(), オプションの signal (AbortSignal) または timeoutMs (ミリ秒) で取り消せて (signal と timeoutMs を両方指定すると先に来た方が有効), オプションの onProgress で進捗を受け取る; text は {texts, pages, sources}, outline が返す目次の配列には truncated も付き, 目次が大きすぎて先頭部分だけが返されたときは true を返し, render は既定で PNG ファイルを書き出し, encoding が 'base64' のときは Base64 を返す, ファイルを書き出す結果には warnings (英語の注意) と並んで warningCodes も付き, 注意ごとの固定コードでスクリプト独自の文言を表示できる (3-Paper PDF 1.1.0 が必要, それより前の版では null); 新しい pdf.control の許可が必要で, OCR でページを認識するには ocr.control の許可も必要
- `機能` host.pdf に AutoJs6 スクリプトと同じフォームの読み取りと入力 (forms, fillForm), 透かし (watermark), ヘッダー, フッターとページ番号 (stamp), テキストレイヤーの追加 (addTextLayer), 圧縮 (compress), 文書情報 (setInfo) と目次 (setOutline) の変更, 検索可能な PDF の作成 (makeSearchable) などのメソッドとその Async 形式を追加し, 開いたドキュメントでも使える (3-Paper PDF 1.1.0 以降が必要, 1.0.0 では UNSUPPORTED で拒否してアップグレードを案内); これらのメソッドは pdf.control の許可を使い, makeSearchable には ocr.control の許可も必要; fillForm の values で signal または timeoutMs という名前のフィールドはフォームのフィールドとして入力され, 取り消しのオプションとしては扱わない
- `機能` host.pdf の引数が 32 KiB を超えると, プラグインのプライベートな一時ファイルを通して自動的に AutoJs6 に渡されるため, 長い目次の書き戻しや長いテキストからの PDF 作成ができる, 引数は最大約 16 MiB で, 超えると上限を示すエラーになる (AutoJs6 6.8.1 以降が必要)
- `機能` host.xlsx を AutoJs6 スクリプトの xlsx モジュールと統一 (3-Tally Sheet 1.0.0 以降と AutoJs6 6.8.1 以降が必要): xlsx, xls, csv と tsv の表の読み書き, 行の追記, 形式の変換, 結合, 分割と重複の削除, 暗号化と復号, ブックを開いてのセル, スタイル, セルの結合, 条件付き書式とデータの入力規則の編集, 大きな表のストリーミング書き出し, 表ビューアーを開くなどのメソッドとその Async 形式はすべて Promise を返し, cancel() で取り消せて, オプションの onProgress で進捗を受け取る; sheet.eachRow は行のまとまりごとにコールバックを呼ぶか, for await でまとまりごとに読み取れて, 日付は Date で読み書きする; 新しい xlsx.control の許可が必要で, 読み取り, ファイルの書き出しとビューアーはすべてこの許可で足りる
- `機能` host.xlsx のシートは AutoJs6 スクリプトと同じく index, rows, cols と dimension のライブプロパティを持ち, 読み取るたびに現在の値を Promise で返す; 表ビューアーのセッションは AutoJs6 スクリプトと同じイベントのメンバー (emit, emitSticky, prependListener, listeners, setMaxListeners など) を持つ; ストリーミング書き出しでは await しない呼び出しもスクリプトの順序どおりに実行され, 送信が失敗するか cancel() で取り消された後はプラグインがまだ受け取っていない行だけを送り直すため, 行が重複して書き出されない
- `機能` host.xlsx に AutoJs6 スクリプトと同じテンプレートへの差し込み (fill), 表の画像化 (renderImage, 開いたシートでも使える), シートのグラフの追加, 読み取り, 変更と削除 (addChart, charts, updateChart, removeChart), ストリーミング書き込み中のグラフ追加 (writer.addChart) などのメソッドとその Async 形式を追加 (3-Tally Sheet 1.1.0 以降が必要, 1.0.x では UNSUPPORTED で拒否してアップグレードを案内); renderImage は出力パスを省略すると host.images と同じ画像を返し, host.images.recycle で回収する; これらのメソッドも xlsx.control の許可だけで使える; 3-Tally Sheet 1.1.0 なら ods の表も読み書きできる (ストリーミング書き込みを除く)
- `機能` host.xlsx の XlsxError は AutoJs6 スクリプトと同じく, 分かっている場合に cause, sheet, ref プロパティを持つ; renderImage が 1 枚の画像の上限を超えて LIMIT_EXCEEDED で拒否した場合, maxScale プロパティで収まる最大の scale を示す
- `機能` host.xlsx.fill メソッドの format オプション, 出力形式 (xlsx, xlsm, xls または ods) の指定に使い, 出力パスの拡張子より優先される
- `改善` カメラ解析のフレーム取得とフレームごとの回収は, 1 回の実行あたり 1024 回のホスト呼び出し上限に数えられず, 長時間の解析がそのために中断されない
- `改善` 録画や加工の間に進捗と結果を確認する呼び出しは, 1 回の実行あたり 1024 回のホスト呼び出し上限に数えられず, 長時間の録画や加工がそのために中断されない
- `改善` host.video / host.audio の TypeScript 宣言 (Node.js プラグインの宣言から生成) を 3-Slate Studio のオプションと項目ごとに照合: 各メソッドのオプション, 戻り値, タイムライン (compose) のフィールドに正確な型が付き, エディターで補完とチェックができる; プラグインが受け付けない書き方 (frames の webp 形式, frame / thumbnail の height, toGif の dither 文字列) は宣言から削除し, flip に both を追加; host.video.record はサイズを指定しないとき端末の H.264 エンコーダーの能力に合わせた既定サイズを使う
- `改善` host.images.getScreenCaptureOptions の TypeScript 宣言に shared と participants プロパティを追加 (AutoJs6 6.8.1 以降が必要), この実行が他のスクリプト, 実行, Web ページと画面キャプチャセッションを共有しているかどうかと, セッションの現在の参加者数を示す
- `改善` host.speech の TypeScript 宣言 (Node.js プラグインの宣言から生成) に 3-Macaw Speech 1.7.0 の新しいオプションとフィールドを追加 (AutoJs6 6.8.1 以降が必要): 認識, listen, wake の thenListen の timestamps オプションと結果の時刻付きの単語 words, wake の autoYield (他のアプリが録音している間マイクを譲る), host.speech.resident.set の autoYield と get が返す paused / autoYield, エラーコード MICROPHONE_BUSY, 機能名 speechTimestamps, speechPause, speechAutoYield; ウェイクの一時停止と再開は AutoJs6 スクリプトでのみ提供され, host.speech には対応するメンバーはありません
- `改善` AutoJs6 6.8.1 以降で生成したパッケージアプリでは host.gallery, host.camera, host.terminal, host.installer, host.plugins.tools, host.yolo を使用できず (これらのモジュールは AutoJs6 でのみ提供), AutoJs6 スクリプトと同じ動作になる: isAvailable は false, terminal.state は 'unavailable', installer.status は {available: false, reason}, installer.authorizer.available と plugins.tools.list / providers は空の配列を返し, その他のメソッドは PACKAGED_APP_UNAVAILABLE で拒否される; デバイスに対応するプラグインがインストールされているかどうかには関係しない
- `改善` AutoJs6 6.8.1 以降で生成したパッケージアプリでは host.video / host.audio は録画 / 録音のみ, host.files.batchRename は履歴メンバーのみを使用でき (加工と名前変更に必要なプラグインは AutoJs6 でのみ使用), AutoJs6 スクリプトと同じ動作になる: video / audio の isAvailable は false, cancelAll は 0, batchRename.isAvailable は false, history は空の配列, deleteHistory は false, clearHistory は 0 を返し, undo は UNDO_UNAVAILABLE で, その他のメソッドは PACKAGED_APP_UNAVAILABLE で拒否される; デバイスに対応するプラグインがインストールされているかどうかには関係しない
- `改善` プラグインセンターの使い方の説明を, はじめに, 主な機能, スクリプトでの使い方, 動作要件, よくある質問の 5 部構成に書き直し
- `改善` プラグインセンターの使い方の説明, README と TypeScript 宣言 (host-client.d.mts) のコメントにある AutoJs6 ドキュメントへのリンクを GitHub Pages 上のアドレス (supermonster003.github.io/AutoJs6-Documentation) に変更

#### v0.22.0

_2026/11/01_

- `機能` Bun.file と node:fs で共有ストレージ (/sdcard など) を読み書き可能: プラグインが宣言する "すべてのファイルへのアクセス" をシステム設定で有効にする必要あり; 共有ストレージで EACCES / EPERM が発生すると, AutoJs6 が実行ごとに最大 1 回, 設定ページに移動できる案内を表示し, エラー自体は変更しない
- `機能` host の util, species, s13n, cvt, fmt, jsox, pinyin とグローバルデータ関数を AutoJs6 スクリプトと統一
- `機能` host の colors / Color, files, zip, mime, 時間記録, storages, mediainfo を AutoJs6 スクリプトと統一; グローバルの open, Color, axios, dayjs, pangu, cheerio, i18n
- `機能` host の app, shell, shizuku モジュールと ShellProcess を AutoJs6 スクリプトと統一し, 結果を Promise で返す
- `機能` host の autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build と notifications の拡張メンバーを AutoJs6 スクリプトと統一; host.global.install() がグローバルシステム関数と R を globalThis に設定
- `機能` host の device, sensors, media を AutoJs6 スクリプトと統一
- `機能` host の ui, floaty, web, compose, terminal, toast, console を AutoJs6 スクリプトと統一し, 画面を AutoJs6 に表示; 新しい terminal.control, floaty.control, floaty.raw, floaty.touch の許可が必要
- `機能` host の automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector と events のキー/タッチ監視を AutoJs6 スクリプトと統一; 新しい accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control, yolo.control の許可が必要
- `機能` host の colors.theme, gallery (3-Maple Image が必要), files.batchRename (Batch Rename が必要), speech.speaker, speech.diarize, speech.detectLanguage, speech.tag; 新しい theme.control, gallery.control, batchrename.control の許可が必要で, 既定では無効; 独立署名されたパッケージアプリは 3-Maple Image と Batch Rename を呼び出せない
- `機能` Flow オブジェクトの await() と sync(timeout) はどちらも Promise を返し, await chain.sync() と記述; timeout (ミリ秒) を超えると TIMEOUT で拒否するが, フローは AutoJs6 スクリプトと同様に継続
- `修正` terminal セッションで waitFor の直後に write を呼ぶと, 高速なエコー出力を waitFor が見逃してタイムアウトすることがあった問題
- `修正` chooseFiles() の直後に web.cancelFileChooser() を呼んでもファイル選択画面が閉じないことがあった問題
- `修正` files.open, files.toFile, zip の相対パスがスクリプトのディレクトリを基準に解決されず, 同じ場所のファイルを見つけられなかった問題
- `修正` すぐに終了するコマンドで shell.exec が ERR_STREAM_DESTROYED エラーになることがあった問題
- `修正` WIDTH / HEIGHT と setScreenMetrics の拡大縮小で画面全体の寸法を使用していなかった問題
- `改善` 1 回のリクエストに含められるホストの許可数の上限を 64 から 128 に拡大
- `改善` ocr の結果に読み取り専用の extras オブジェクトを追加し, オプション宣言に useOpenCL, mergeLine などの認識オプションを追加
- `改善` host.speech.models.list の型宣言に updateAvailable と latestVersionCode を追加し, インストール済みモデルの更新を判定可能 (3-Macaw Speech 1.4.0 以降が必要)

#### v0.21.0

_2026/10/22_

- `機能` Node.js/Bun/Worker の ai.agent タスク制御とイベント, 登録済みスクリプトのコンテキストと結果, パッケージ化アプリの明示的な認可

##### その他のリリース履歴

- [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/app/src/main/assets/doc/CHANGELOG-ja.md)

******

### Build と検証

******

Verification または Gradle packaging の前に Git LFS で 2 つの pinned runtime binary を materialize する必要があります. 標準 local check は以下のとおりです. JDK 17 以降, Node.js, Android SDK 36 が必要です.

```powershell
node tools\bun-runtime\verify-runtime.mjs
node --test tools\bun-runtime\release\release-asset-common.test.mjs
py .python\generate_markdown.py --check
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug :app:assembleDebugAndroidTest :app:lintDebug
```

******

### ローカライズと文書生成

******

JSON と Markdown template を編集してから `py .python/generate_markdown.py` を実行します. 生成済み README, changelog, plugin-instruction file は直接編集しないでください. `--check` は file を書き込まずに language shape, version alignment, localized resource, orphan artifact, generated-file drift を検証します.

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

### ライセンス

******

Plugin code は [Mozilla Public License 2.0](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE) です. Bundled official Bun executable は MIT licensed Bun code, LGPL-2 で statically linked された JavaScriptCore と WebKit, および個別 license の third-party component を含みます. 該当 Release では公開 license/relinking notice と一致する対応 source assets を APK とは分離して同じ Release に置き, 自動技術検証済みの machine-readable manifest と SHA256SUMS を提供します. [Third-Party Notices](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md) と pinned Bun [LICENSE.md](https://github.com/oven-sh/bun/blob/bun-v1.4.0/LICENSE.md) を確認してください.

******

### リンク

******

- AutoJs6 project: https://github.com/SuperMonster003/AutoJs6
- Bun 公式サイト: https://bun.sh/
- 固定 Bun release: https://github.com/oven-sh/bun/releases/tag/bun-v1.4.0
- 第三者通知: https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/16kb.md)
