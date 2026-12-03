******

### リリース履歴

******

# v0.23.0

###### 2026/12/03

* `機能` host.camera を AutoJs6 スクリプトの camera モジュールと統一 (3-Prism Camera 1.0.0 以降と AutoJs6 6.8.1 以降が必要): レンズの一覧, 撮影, セッションを開いてフレームを 1 枚ずつ解析し, フラッシュ, ズーム, 露出, フォーカスを制御して結果を Promise で返す; 各フレームはコールバックの終了後に自動で回収され, 処理が追いつかない場合は新しいフレームが古いフレームを置き換えて破棄数に数えられる; 必要なのは新しい camera.control の許可のみで, フレームの解析と写真に画像の許可は不要 (写真は host.camera.recycle で回収); samples/camera-frames.bun.js でフレームごとの解析と撮影を示す
* `機能` カメラセッションが閉じると close イベントで理由 (script, host, pluginUi, cameraDisconnected, policy, error) を通知; ユーザーが 3-Prism Camera の画面でカメラを引き継いだ (pluginUi) 場合は今回の実行も終了し, AutoJs6 スクリプトと同じ動作
* `機能` host.video / host.audio を AutoJs6 スクリプトの video / audio モジュールと統一 (AutoJs6 6.8.1 以降が必要, トリミングや変換などの加工には 3-Slate Studio も必要): 画面録画と録音, メディア情報, トリミング, 結合, 速度変更, トランスコード, フレーム抽出, GIF 変換, ミックス, 字幕などのメソッドとその Async 形式はすべて Promise を返し, オプションの onProgress で進捗を受け取り, onStop は録画や録音の終了後に実行される; 新しい mediastudio.control の許可が必要で, 画面録画には screen.capture と screen.record の許可, マイク音声の録音 (audio.record を含む) には screen.record.microphone の許可, 再生音の録音には screen.capture と screen.record.playback の許可も必要
* `機能` host.speech.prepare / prepareAsync / release と host.speech.resident を AutoJs6 スクリプトの speech モジュールと統一 (AutoJs6 6.8.1 以降と, 事前読み込みと常時ウェイクワードに対応した 3-Macaw Speech が必要): prepare は音声エンジンを事前に読み込み, keepLoaded を付けるとスクリプト終了後も読み込んだまま保ち, release は保持したエンジンを返す; host.speech.resident は常時ウェイクワードとその動作を読み書きし, 常時ウェイクのオンとオフを切り替え, on('hit') で検出を受け取る; 既存の speech.control 許可で使え, 結果はすべて Promise で返り, プラグインまたは AutoJs6 が対応していない場合は FEATURE_UNAVAILABLE で拒否され, host.speech.resident.enabled は false になる
* `機能` host.pdf を AutoJs6 スクリプトの pdf モジュールと統一 (3-Paper PDF 1.0.0 以降と AutoJs6 6.8.1 以降が必要): 情報, テキスト, 目次と画像の読み取り, 検索, ページの画像へのレンダリング, ページの結合 (オプションの displayNames で各ファイルの目次タイトルを指定), 分割, 抽出, 削除, 並べ替えと回転, 画像, テキストや HTML からの PDF 作成, 暗号化と復号, ドキュメントとビューアーを開くなどのメソッドとその Async 形式はすべて Promise を返し, cancel(), オプションの signal (AbortSignal) または timeoutMs (ミリ秒) で取り消せて (signal と timeoutMs を両方指定すると先に来た方が有効), オプションの onProgress で進捗を受け取る; text は {texts, pages, sources}, outline が返す目次の配列には truncated も付き, 目次が大きすぎて先頭部分だけが返されたときは true を返し, render は既定で PNG ファイルを書き出し, encoding が 'base64' のときは Base64 を返す, ファイルを書き出す結果には warnings (英語の注意) と並んで warningCodes も付き, 注意ごとの固定コードでスクリプト独自の文言を表示できる (3-Paper PDF 1.1.0 が必要, それより前の版では null); 新しい pdf.control の許可が必要で, OCR でページを認識するには ocr.control の許可も必要
* `機能` host.pdf に AutoJs6 スクリプトと同じフォームの読み取りと入力 (forms, fillForm), 透かし (watermark), ヘッダー, フッターとページ番号 (stamp), テキストレイヤーの追加 (addTextLayer), 圧縮 (compress), 文書情報 (setInfo) と目次 (setOutline) の変更, 検索可能な PDF の作成 (makeSearchable) などのメソッドとその Async 形式を追加し, 開いたドキュメントでも使える (3-Paper PDF 1.1.0 以降が必要, 1.0.0 では UNSUPPORTED で拒否してアップグレードを案内); これらのメソッドは pdf.control の許可を使い, makeSearchable には ocr.control の許可も必要; fillForm の values で signal または timeoutMs という名前のフィールドはフォームのフィールドとして入力され, 取り消しのオプションとしては扱わない
* `機能` host.pdf の引数が 32 KiB を超えると, プラグインのプライベートな一時ファイルを通して自動的に AutoJs6 に渡されるため, 長い目次の書き戻しや長いテキストからの PDF 作成ができる, 引数は最大約 16 MiB で, 超えると上限を示すエラーになる (AutoJs6 6.8.1 以降が必要)
* `機能` host.xlsx を AutoJs6 スクリプトの xlsx モジュールと統一 (3-Tally Sheet 1.0.0 以降と AutoJs6 6.8.1 以降が必要): xlsx, xls, csv と tsv の表の読み書き, 行の追記, 形式の変換, 結合, 分割と重複の削除, 暗号化と復号, ブックを開いてのセル, スタイル, セルの結合, 条件付き書式とデータの入力規則の編集, 大きな表のストリーミング書き出し, 表ビューアーを開くなどのメソッドとその Async 形式はすべて Promise を返し, cancel() で取り消せて, オプションの onProgress で進捗を受け取る; sheet.eachRow は行のまとまりごとにコールバックを呼ぶか, for await でまとまりごとに読み取れて, 日付は Date で読み書きする; 新しい xlsx.control の許可が必要で, 読み取り, ファイルの書き出しとビューアーはすべてこの許可で足りる
* `機能` host.xlsx のシートは AutoJs6 スクリプトと同じく index, rows, cols と dimension のライブプロパティを持ち, 読み取るたびに現在の値を Promise で返す; 表ビューアーのセッションは AutoJs6 スクリプトと同じイベントのメンバー (emit, emitSticky, prependListener, listeners, setMaxListeners など) を持つ; ストリーミング書き出しでは await しない呼び出しもスクリプトの順序どおりに実行され, 送信が失敗するか cancel() で取り消された後はプラグインがまだ受け取っていない行だけを送り直すため, 行が重複して書き出されない
* `機能` host.xlsx に AutoJs6 スクリプトと同じテンプレートへの差し込み (fill), 表の画像化 (renderImage, 開いたシートでも使える), シートのグラフの追加, 読み取り, 変更と削除 (addChart, charts, updateChart, removeChart), ストリーミング書き込み中のグラフ追加 (writer.addChart) などのメソッドとその Async 形式を追加 (3-Tally Sheet 1.1.0 以降が必要, 1.0.x では UNSUPPORTED で拒否してアップグレードを案内); renderImage は出力パスを省略すると host.images と同じ画像を返し, host.images.recycle で回収する; これらのメソッドも xlsx.control の許可だけで使える; 3-Tally Sheet 1.1.0 なら ods の表も読み書きできる (ストリーミング書き込みを除く)
* `機能` host.xlsx の XlsxError は AutoJs6 スクリプトと同じく, 分かっている場合に cause, sheet, ref プロパティを持つ; renderImage が 1 枚の画像の上限を超えて LIMIT_EXCEEDED で拒否した場合, maxScale プロパティで収まる最大の scale を示す
* `機能` host.xlsx.fill メソッドの format オプション, 出力形式 (xlsx, xlsm, xls または ods) の指定に使い, 出力パスの拡張子より優先される
* `改善` カメラ解析のフレーム取得とフレームごとの回収は, 1 回の実行あたり 1024 回のホスト呼び出し上限に数えられず, 長時間の解析がそのために中断されない
* `改善` 録画や加工の間に進捗と結果を確認する呼び出しは, 1 回の実行あたり 1024 回のホスト呼び出し上限に数えられず, 長時間の録画や加工がそのために中断されない
* `改善` host.video / host.audio の TypeScript 宣言 (Node.js プラグインの宣言から生成) を 3-Slate Studio のオプションと項目ごとに照合: 各メソッドのオプション, 戻り値, タイムライン (compose) のフィールドに正確な型が付き, エディターで補完とチェックができる; プラグインが受け付けない書き方 (frames の webp 形式, frame / thumbnail の height, toGif の dither 文字列) は宣言から削除し, flip に both を追加; host.video.record はサイズを指定しないとき端末の H.264 エンコーダーの能力に合わせた既定サイズを使う
* `改善` host.images.getScreenCaptureOptions の TypeScript 宣言に shared と participants プロパティを追加 (AutoJs6 6.8.1 以降が必要), この実行が他のスクリプト, 実行, Web ページと画面キャプチャセッションを共有しているかどうかと, セッションの現在の参加者数を示す
* `改善` host.speech の TypeScript 宣言 (Node.js プラグインの宣言から生成) に 3-Macaw Speech 1.7.0 の新しいオプションとフィールドを追加 (AutoJs6 6.8.1 以降が必要): 認識, listen, wake の thenListen の timestamps オプションと結果の時刻付きの単語 words, wake の autoYield (他のアプリが録音している間マイクを譲る), host.speech.resident.set の autoYield と get が返す paused / autoYield, エラーコード MICROPHONE_BUSY, 機能名 speechTimestamps, speechPause, speechAutoYield; ウェイクの一時停止と再開は AutoJs6 スクリプトでのみ提供され, host.speech には対応するメンバーはありません
* `改善` AutoJs6 6.8.1 以降で生成したパッケージアプリでは host.gallery, host.camera, host.terminal, host.installer, host.plugins.tools, host.yolo を使用できず (これらのモジュールは AutoJs6 でのみ提供), AutoJs6 スクリプトと同じ動作になる: isAvailable は false, terminal.state は 'unavailable', installer.status は {available: false, reason}, installer.authorizer.available と plugins.tools.list / providers は空の配列を返し, その他のメソッドは PACKAGED_APP_UNAVAILABLE で拒否される; デバイスに対応するプラグインがインストールされているかどうかには関係しない
* `改善` AutoJs6 6.8.1 以降で生成したパッケージアプリでは host.video / host.audio は録画 / 録音のみ, host.files.batchRename は履歴メンバーのみを使用でき (加工と名前変更に必要なプラグインは AutoJs6 でのみ使用), AutoJs6 スクリプトと同じ動作になる: video / audio の isAvailable は false, cancelAll は 0, batchRename.isAvailable は false, history は空の配列, deleteHistory は false, clearHistory は 0 を返し, undo は UNDO_UNAVAILABLE で, その他のメソッドは PACKAGED_APP_UNAVAILABLE で拒否される; デバイスに対応するプラグインがインストールされているかどうかには関係しない
* `改善` プラグインセンターの使い方の説明を, はじめに, 主な機能, スクリプトでの使い方, 動作要件, よくある質問の 5 部構成に書き直し
* `改善` プラグインセンターの使い方の説明, README と TypeScript 宣言 (host-client.d.mts) のコメントにある AutoJs6 ドキュメントへのリンクを GitHub Pages 上のアドレス (supermonster003.github.io/AutoJs6-Documentation) に変更

# v0.22.0

###### 2026/11/01

* `機能` Bun.file と node:fs で共有ストレージ (/sdcard など) を読み書き可能: プラグインが宣言する "すべてのファイルへのアクセス" をシステム設定で有効にする必要あり; 共有ストレージで EACCES / EPERM が発生すると, AutoJs6 が実行ごとに最大 1 回, 設定ページに移動できる案内を表示し, エラー自体は変更しない
* `機能` host の util, species, s13n, cvt, fmt, jsox, pinyin とグローバルデータ関数を AutoJs6 スクリプトと統一
* `機能` host の colors / Color, files, zip, mime, 時間記録, storages, mediainfo を AutoJs6 スクリプトと統一; グローバルの open, Color, axios, dayjs, pangu, cheerio, i18n
* `機能` host の app, shell, shizuku モジュールと ShellProcess を AutoJs6 スクリプトと統一し, 結果を Promise で返す
* `機能` host の autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build と notifications の拡張メンバーを AutoJs6 スクリプトと統一; host.global.install() がグローバルシステム関数と R を globalThis に設定
* `機能` host の device, sensors, media を AutoJs6 スクリプトと統一
* `機能` host の ui, floaty, web, compose, terminal, toast, console を AutoJs6 スクリプトと統一し, 画面を AutoJs6 に表示; 新しい terminal.control, floaty.control, floaty.raw, floaty.touch の許可が必要
* `機能` host の automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector と events のキー/タッチ監視を AutoJs6 スクリプトと統一; 新しい accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control, yolo.control の許可が必要
* `機能` host の colors.theme, gallery (3-Maple Image が必要), files.batchRename (Batch Rename が必要), speech.speaker, speech.diarize, speech.detectLanguage, speech.tag; 新しい theme.control, gallery.control, batchrename.control の許可が必要で, 既定では無効; 独立署名されたパッケージアプリは 3-Maple Image と Batch Rename を呼び出せない
* `機能` Flow オブジェクトの await() と sync(timeout) はどちらも Promise を返し, await chain.sync() と記述; timeout (ミリ秒) を超えると TIMEOUT で拒否するが, フローは AutoJs6 スクリプトと同様に継続
* `修正` terminal セッションで waitFor の直後に write を呼ぶと, 高速なエコー出力を waitFor が見逃してタイムアウトすることがあった問題
* `修正` chooseFiles() の直後に web.cancelFileChooser() を呼んでもファイル選択画面が閉じないことがあった問題
* `修正` files.open, files.toFile, zip の相対パスがスクリプトのディレクトリを基準に解決されず, 同じ場所のファイルを見つけられなかった問題
* `修正` すぐに終了するコマンドで shell.exec が ERR_STREAM_DESTROYED エラーになることがあった問題
* `修正` WIDTH / HEIGHT と setScreenMetrics の拡大縮小で画面全体の寸法を使用していなかった問題
* `改善` 1 回のリクエストに含められるホストの許可数の上限を 64 から 128 に拡大
* `改善` ocr の結果に読み取り専用の extras オブジェクトを追加し, オプション宣言に useOpenCL, mergeLine などの認識オプションを追加
* `改善` host.speech.models.list の型宣言に updateAvailable と latestVersionCode を追加し, インストール済みモデルの更新を判定可能 (3-Macaw Speech 1.4.0 以降が必要)

# v0.21.0

###### 2026/10/22

* `機能` Node.js/Bun/Worker の ai.agent タスク制御とイベント, 登録済みスクリプトのコンテキストと結果, パッケージ化アプリの明示的な認可

# v0.20.0

###### 2026/10/22

* `機能` Node.js, Bun と Worker の AI テキスト生成, ストリーミング, モデル一覧と永続セッション, キャンセルと 3-Stone AI によるパッケージアプリごとの許可に対応

# v0.19.0

###### 2026/10/21

* `機能` Node.js, Bun と Worker の Flow within/scope による検索範囲の継承, コンパス移動と結果の射影, および press/swipe/gesture/gestures のオーバーロード

# v0.18.0

###### 2026/10/21

* `機能` Node.js, Bun と Worker の Flow 高度なクリック, スクロール, 入力, リスト収集と実際のイベント待機, 監視準備完了, スナップショット検証とキャンセルに対応
* `修正` Bun の画面イベント待機が他のホスト呼び出しを妨げ, Flow の非同期検証がタイムアウトする問題

# v0.17.0

###### 2026/10/21

* `機能` Node.js, Bun, Worker 向けの flow 非同期チェーンと条件/安定性待機, 分岐のキャンセル, ステップの再試行, ホスト画面のスナップショットに対応

# v0.16.0

###### 2026/10/21

* `機能` Bun mail.control: メールアカウント接続, メール操作, 添付ファイルとメールボックス監視, キャンセルと Worker 終了時の解放
* `修正` Bun の機能名の型に tts.control, speech.control と epub.control が欠落する問題

# v0.15.0

###### 2026/10/21

* `機能` Bun: EPUB 書籍の読み込み, リソース出力, 検索とイベント付きリーダーセッション

# v0.14.0

###### 2026/10/20

* `機能` Node.js/Bun/Worker の speech 音声認識とモデル管理 API で WAV/PCM, 書き起こしとウェイクワードのセッション, モデルのインストールとインポート, 音声合成とキャンセル時の解放に対応

# v0.13.0

###### 2026/10/20

* `機能` Node.js/Bun/Worker の音声合成 API でエンジンと音声の照会, 読み上げ, 無音, 音声ファイル合成とタスクイベントに対応

# v0.12.0

###### 2026/10/20

* `機能` Node.js/Bun/Worker の Java コールバック, サブクラス生成と JAR/DEX 読み込みで Promise の戻り値, 親クラス呼び出しと終了時の解放に対応

# v0.11.0

###### 2026/10/20

* `機能` Node.js/Bun/Worker の Java/Android 相互運用で公開コンストラクターとメンバー, 配列, 正確な long 値, 明示的なオーバーロードとアプリの Context ハンドルに対応

# v0.10.0

###### 2026/10/19

* `機能` Node.js, Bun と Worker の Android オブジェクトヘルパー, Paint, ColorStateList, テーマ色と FileProvider URI
* `機能` Node.js と Bun の永続的なカレンダーと IntentTask API, 毎日, 毎週, 毎月, 毎年, 単発, カウントダウンとブロードキャストのタスク

# v0.9.0

###### 2026/10/19

* `機能` Bun と Node.js Worker のデバイス制御とダイアログ API, 明るさ, 音量と独立したウィンドウ解放

# v0.8.0

###### 2026/10/19

* `機能` Bun と Node.js Worker のホストイベントと通知 API, 独立した購読と通知の解放

# v0.7.0

###### 2026/10/19

* `機能` Bun, Node.js と Worker のホスト Shell API, ストリーム入出力, Shizuku 許可とプロセス解放

# v0.6.0

###### 2026/10/19

* `機能` Bun と Node.js Worker のセンサー取得と購読 API, キャンセルとリスナーの自動解放

# v0.5.0

###### 2026/10/19

* `機能` Node.js Worker と Bun の database/sqlite API. パラメーター付きクエリ, トランザクション, 永続化に対応

# v0.4.0

###### 2026/10/19

* `機能` Bun ファイルと永続ストレージ API. 個別のホストファイル権限と Node.js ストレージの共有に対応

# v0.3.0

###### 2026/10/19

* `機能` Bun のユーザー補助, アプリ操作, クリップボード API を Node.js の対応インターフェースに合わせ, 個別の許可とパッケージ化アプリに対応

# v0.2.14

###### 2026/10/18

* `機能` Node.js/Bun の WebView 画面共有アダプター, フォアグラウンドサービスによる録音とネイティブのバックグラウンド動画録画, Node Worker にも対応

# v0.2.13

###### 2026/10/18

* `機能` WebView の getUserMedia/MediaRecorder による音声と動画のストリーミング, ページの Promise 待機, Android メディア権限の明示的な要求と Worker のライフサイクル管理

# v0.2.12

###### 2026/10/18

* `機能` Bun: WebView の動画撮影と前面での AAC/M4A 録音, メディア設定, 選択待ち時間の指定と一時ファイルの削除

# v0.2.11

###### 2026/10/18

* `機能` Bun: WebView のフルサイズ写真撮影, 保存先とディレクトリの選択, 文書バイトの読み取り, blob/data の分割ダウンロードと選択先への出力
* `機能` 撮影やファイル操作を待つ Bun プロジェクトとパッケージ化アプリ向けの timeoutMs 実行時間設定

# v0.2.10

###### 2026/10/18

* `機能` Bun: WebView の HTTP(S) ダウンロード, システムファイル選択, 非同期 WebViewClient/WebChromeClient コールバックとネイティブのナビゲーションおよびリソース規則

# v0.2.9

###### 2026/10/18

* `機能` Bun: WebView のページ読み込みと JavaScript 戻り値, Drawer パネル, Toolbar ナビゲーションとメニュー, ViewPager ページと非同期ネイティブイベント

# v0.2.8

###### 2026/10/18

* `機能` Bun が一般的な XML フォームとレイアウト, ネイティブ View の非同期プロパティ操作, 順序付き代入, エラー復旧に対応

# v0.2.7

###### 2026/10/18

* `機能` Bun が実行に属する View ハンドル, 非同期 AndroidView ファクトリー, XML Compose コンテナへの接続, パッケージ化アプリに対応
* `機能` Bun Runtime が独自署名の Bun プロジェクトに対応し, ホスト機能の明示的な宣言と対応する Runtime Kit で Compose 連携を提供

# v0.2.6

###### 2026/10/18

* `機能` Pinyin/Pinyin4j, リアルタイム座標変換とコンソール操作用の明示的なホスト API クライアント, TypeScript 型宣言と機能別の許可設定 (対応する AutoJs6 ホストが必要)
* `機能` ホストクライアントで OpenCC 変換と一般的な画像 API を提供, ピクセル取得, エンコード, 変換, 色検索と実行ごとの画像解放に対応; ホスト画像ファイルへのアクセスは個別許可で初期状態では無効
* `機能` Bun が個別許可による画面キャプチャ, Android の同意, タイムアウト/キャンセル時の解放と再申請に対応
* `機能` Bun screenRecorder が H.264 MP4 録画, マイク/アプリ再生/ミックスの AAC 音声と録画中の画面取得に対応し, 個別の音声許可とキャンセル時の削除を提供
* `機能` Bun images が高度なフィルター, 色空間変換, 複数色検索, 円検出, 類似度指標と URL 読み込みに対応
* `機能` Bun images が SIFT/ORB 特徴抽出と照合, シーン座標と ObjectFrame の幾何情報, 実行単位の Mat/特徴ハンドル管理に対応
* `機能` Bun images が PNG 量子化と圧縮, 品質/メモリ指標, バイナリ結果とファイル記述子への出力に対応
* `機能` Bun UI と Compose がネイティブレイアウト, データコンポーネント, リアクティブ状態, ウィンドウイベント, 個別権限と自動クリーンアップに対応
* `修正` 座標クライアントの明示的な undefined 第1引数が引数なしの寸法取得や座標0として扱われる問題
* `改善` プラグインセンターのアイコンに Icon Studio で調整したサイズ, 位置, 明暗の図稿と円形背景を適用し, 再生成可能な原稿とパラメーターを保持
* `改善` Android のアプリ情報アイコンに Icon Studio と共通の図案と明暗の背景色を使用し, プラグインセンターの透明な図案と既存のランチャー設定を維持

# v0.2.5

###### 2026/09/20

* `ヒント` 正式プラグインの要件は引き続き Android 13 (API 33) 以降
* `修正` 共有ビルドプラグイン 1.8.3 により, AGP 9.1 での SDK XML v4 解析警告と, JVM 単体テストの組み立て時に APK ネイティブライブラリのアラインメント検証が誤って実行される問題
* `改善` 公開済み v0.2.4 の APK/対応ソース資産の検証と, 最終リリースバイト上での 4 環境の署名済み最終 APK 受け入れを保存: Sony API 33 arm64 と Xiaomi API 35 universal は公開済み v0.2.3 からのその場上書き更新, Redmi API 33 arm64 と x86_64 API 33 AVD は新規インストールで, force-stop 前後とも 11/11 グループ (第 11 グループはプロセス内 broker による動的能力ブリッジ); 今回 16 KiB デバイスは利用できず, ランタイムのペイロードは v0.2.2 から不変; 公開済みタグは書き換えず, Android/16 KB の互換範囲は拡大しない

# v0.2.4

###### 2026/09/16

* `機能` M7 第二部分: 実行時の動的呼び出し用機能ブリッジと最初の 2 つの動的機能 `ui.toast` / `device.info`. ホストが runScript リクエストに `hostCapabilityBridgeVersion = 1`, `hostCapabilityBroker` (IBinder), `hostCapabilities` (許可された機能 ID) を含めると, プラグインは実行ごとに私有キャッシュディレクトリへ unix socket を作成し (環境変数 `AUTOJS6_HOST_BRIDGE_SOCKET`), スクリプトは `fetch(url, { unix })` で `GET /v1/info` と `POST /v1/<機能 ID>` を送ります (JSON リクエスト <= 64 KiB, 結果 <= 256 KiB, 1 回の実行につき最大 1024 回, 同時 4 件, 1 回 10 s のタイムアウト). プラグインは oneway AIDL `IBunHostCapabilityBroker` でホストへ中継し, この実行に対するホスト UID からのコールバックだけを受け付けます. ブリッジレベルのエラーコード (INVALID_REQUEST 400, NOT_GRANTED 403, UNKNOWN_CAPABILITY 404, PAYLOAD_TOO_LARGE 413, TOO_MANY_REQUESTS/QUOTA_EXCEEDED 429, HOST_UNAVAILABLE 503, TIMEOUT 504, INTERNAL 500) は JSON 応答にのみ現れ, runScript の終端エラーコード集合は不変で, 終端 Bundle に `hostBridgeDelivered` と `hostCalls` が加わります; 実行終了時に socket と未完了の呼び出しを閉じます. 機能キー `SUPPORTS_HOST_CAPABILITY_BRIDGE`, 共有契約 AAR は 22437 bytes に更新; ブリッジを提供しないホストの挙動は完全に不変
* `改善` Android 17 のローカルネットワーク認可をプラグインセンターの有効化操作と設定に統一し, ランチャーの認可ページを削除; 未許可時は無効のまま自動起動を通知せずにスキップ
* `改善` 公開済み v0.2.3 の APK/ソース資産検証と最終公開バイトでの 5 環境の署名済み最終 APK 受け入れ結果を記録: Sony API 33 arm64 と Xiaomi API 35 universal は公開済み v0.2.2 からの上書き更新, Redmi API 33 arm64, x86_64 API 33 AVD と Samsung SM-A566B API 36 ネイティブ arm64 16 KiB 実機は新規インストールで, いずれも force-stop 前後で 10/10 グループ (第 10 グループはホスト情報スナップショット); 公開済みタグは書き換えず, Android/16 KB 互換範囲も拡大しない
* `改善` Android 17 (SDK 37) に対応し, プラグイン独立のローカルネットワーク権限設定と復旧案内を提供

# v0.2.3

###### 2026/09/16

* `機能` M7 最初のホスト機能: 読み取り専用のホスト情報スナップショット. ホストが runScript リクエストに `hostInfoVersion = 1` と `hostInfo` (パッケージ名, 任意の versionDate と languageTag) を載せると, プラグインはそのパッケージが Binder 呼び出し元 UID のものか確認し, PackageManager でホストのバージョンを自ら解決し, ホスト/プラグイン/今回の実行の事実を 16 KiB 以下の JSON として実行ディレクトリの `autojs6/host-info.json` (`project` の外, 実行ディレクトリと共に削除) に書き, 環境変数 `AUTOJS6_HOST_INFO_FILE` でスクリプトに知らせます; 終了 Bundle に `hostInfoDelivered` が加わります. 能力ビット `SUPPORTS_HOST_INFO`; 環境変数の接頭辞 `AUTOJS6_` はプラグイン予約で, ホストのリクエストが含むと INVALID_REQUEST で拒否し, 偽装したパッケージ名や未知のバージョンも Bun 起動前に拒否します. 共有契約 AAR は 14073 bytes に更新; スナップショットを提供しないホストの挙動は従来と同じです
* `改善` 公開済み v0.2.2 の APK/ソース資産検証と 4 環境での署名済み最終 APK 受け入れ結果を記録: Sony API 33 arm64 と Xiaomi API 35 universal は公開済み v0.2.0 からの上書き更新, Redmi API 33 arm64 と x86_64 API 33 AVD は新規インストールで, いずれも force-stop 前後に 9/9 グループ通過. 公開タグを書き換えず, Android/16 KB 互換性の範囲も拡大しない
* `改善` ホスト master (7c31269cc) からローカルビルドした AutoJs6 と公開済み v0.2.2 x86_64 プラグインで, API 33 AVD 上のホストからプラグインへの実プロジェクト往復を検証: 相対 import と JSON import を含む project.json プロジェクト, package.json の TypeScript プロジェクト, および単一ファイルとして引き続き失敗する素のファイル対照. ホスト自体の公開は未実施
* `改善` v0.2.2 のリリース証跡に, ネイティブ arm64 16 KiB ハードウェア上での署名済み最終 APK 受け入れを補足: 公開済み arm64-v8a APK を Samsung SM-A566B (API 36, Remote Test Lab) に新規インストールし, force-stop 前後で各 9/9 グループに合格, インストール後のバイトをリリース資産に紐付け, その後アンインストール. 記録は 5 環境をカバー
* `改善` 同じローカルビルドの AutoJs6 ホスト (master 7c31269cc) と公開済み v0.2.2 arm64-v8a プラグインで, ネイティブ ARM64 実機 2 台でホストからプラグインへの実プロジェクト往復を再実施: Samsung SM-A566B (API 36, 16 KiB ページ) と Redmi 22120RN86C (API 33) でそれぞれ project.json プロジェクトを 2 回, package.json の TypeScript プロジェクトを 1 回, 素のファイル対照を実行し, すべて期待どおりの結果. ホストの公開はユーザーの判断のまま
* `改善` 新しい 2 つのテスト (スナップショットは提供時のみ配布し検証する, ホストの globals は ReferenceError で明確に失敗する) を含む instrumentation スイートを Redmi 22120RN86C (API 33) と Samsung SM-A566B (API 36, 16 KiB ページ) で実行し各 OK (17 tests); さらにローカルビルドの AutoJs6 ホスト (master d9b4033bd + attachHostInfo) とローカルの 0.2.3 release プラグインで両デバイス上のホストからプラグインへのスナップショット往復を完了: 単一ファイルと project.json プロジェクトの両方が検証済みのホスト/プラグイン/実行の事実を読み取り, ホストの許可を取り消すとスクリプトは absent を受け取り, 復元すると再びスナップショットを受け取る. ホストはユーザーの元の APK に復元済み; 記録は docs/compatibility/2026-09-16-m7-host-info-snapshot

# v0.2.2

###### 2026/09/15

* `機能` ワークスペースアーカイブによる複数ファイルプロジェクトの実行を追加 (M6): 共有契約に workspaceArchiveVersion, workspaceEntryPoint, workspaceMaxEntries, workspaceMaxBytes の要求キーと SUPPORTS_WORKSPACE_ARCHIVE 能力を追加し, runScript は上限付き ZIP スナップショットを実行ごとの私有ワークスペースへアトミックに展開してから, プロジェクトディレクトリを作業ディレクトリとしてエントリファイルを実行. 規則: 相対パスのみ, トラバーサル/絶対/バックスラッシュ/コロン/制御文字パスの拒否, 大文字小文字と Unicode 正規化形式を区別しない重複検出, ファイル/ディレクトリ競合検査, 最大 16384 エントリ, 展開後 64 MiB かつ 1 ファイル 16 MiB, エントリポイント検証とキャンセル時のクリーンアップ; 通常ファイルとディレクトリのみを作成し, キーを持たないホストは従来どおり単一ソース経路のまま. プロジェクトディレクトリを梱包するホストが必要; AutoJs6 エンジン側の変更は併せて準備済みで未公開
* `修正` Release 検証ツールが相対的なアーカイブ名でプロジェクトソースアーカイブのメンバーを読み取るように修正し, 監督プロセスソースの厳密な検証を Windows の GNU tar でも動作させる; CI と公開アセットは変更なし
* `修正` 実験版の watch 再読み込みで close_range 失敗時に記述子が漏れる問題を修正: 既存の有界 raw syscall フォールバックで exec 前に実際の FD に CLOEXEC を設定し, 設定が不完全なら停止. stdio, 明示的な IPC と従来のシグナル処理を維持. GCC/Clang の完全なソース比較テストで実際の exec, 高番号 FD, 引き下げたハード上限と注入エラーを検証. 新しい native ビルドと変更のない Android テストは個別に記録し, 過去の失敗, 公式成果物と配布範囲は維持
* `修正` Bun ソース更新後の過去の実験用 JSC 候補の検証を修正: 完全な変更不能のビルド記録に結び付け, 新規ビルドでは現在の入力を引き続き厳密に検証
* `修正` 実験版 Android の epoll 待機中にブロック済み pending シグナルが早期配送される問題を修正: 呼び出し元の mask を保持し, 既存の epoll_pwait2 除外を呼び出し箇所でも維持. GCC/Clang 回帰は修正前後の待機関数全体をコンパイルして検証. 新しい native ビルドと変更のない実機テストは別途記録し, 11 パッチ版の失敗記録と公式対応範囲を維持. 変更していないスイートを 5 つのネイティブ 4 KiB 環境で各 2 回実行し, アプリプローブ 330/330 と Binder 80/80 が成功. API 28 の ART 起動失敗 2 件を別途保存し, 同一 APK による 3 回目の試行では両ラウンドが成功. 新ソースの Samsung ARM64 固定スイート検証は完了; JSC rebase は別途記録
* `修正` 過去の 11 パッチ版の結果: 実験版 Android の spawn が pending SIGSYS を早期配送する問題を修正: 親で呼び出し元の mask を保持し, 設定中のシグナル処理は子だけで有効化. SIGSYS がブロックされている場合は既存の子 cgroup 参加経路を使用. GCC/Clang のホスト回帰で本体関数全体と旧ソースの失敗対照を検証し, 新ソースのビルドと実機証拠は過去の受け入れ結果や公式対応範囲と分離して記録. 実機追試では spawn 直後のシグナル保持は確認できましたが, 非同期待機中に引き続き早期配送されます. epoll のレジスタとマスクの読み取り専用証拠で次の阻害要因を特定し, 全 33 プローブのゲートは未通過です
* `修正` 実行環境の準備確認が一時的に失敗した場合, 30 秒の待機後の要求で再試行し, 同時要求では確認結果を共有するよう修正. 各確認出力を 4 KiB に制限し, 翻訳済みの概要に API, ABI, 段階, 実行環境の識別情報, 終了コードと再試行方針を追加. シグナルは推定であることを明示し, ネイティブバイナリと対応範囲は維持
* `修正` 実験版 Android で SIGSYS をブロックしたまま最初の非同期 spawn を行う際の pidfd 検出クラッシュを修正し, 既存の waiter フォールバックで呼び出し元のマスクと保留中のシグナルを維持. 10 パッチ版は 5 つのネイティブ 4 KiB 環境で従来の 31 プローブ (310/310) と全 8 項目の Binder テスト (80/80) に合格. 元の終了コードが失われたことを明記してビルド完了の証拠を復元し, 初回の ART 起動失敗を別途保存. 新バイナリの JSC rebase と Release の検証は未完了で, 公式バイナリは変更なし
* `修正` 固定 WebKit を明示的な大ページ, JIT, アロケータ設定で再構築し Bun を再リンクして, 実験版ネイティブ x86_64 16 KiB の JavaScriptCore 起動中止を修正. 4 KiB と 16 KiB の AVD で全 Binder テストが各 2 回成功 (32/32). 公式バイナリと 4 KiB ガードは変更せず, Release 検証は別途必要
* `改善` 本番 Binder サービス経由の固定オフライン TLS/IPv6 4 モードを追加: TLS 1.2/1.3, 証明書とホスト名の拒否, 検証済み HTTPS, IPv6 TCP/UDP/HTTP. 公開テスト証明書, 正確なソース, APK, 両パッケージの UID を結び付け, 既存テスト数と公開範囲を保持
* `改善` 本番 Binder サービス経由の固定オフライン API 4 モードを追加: ファイルとディレクトリ監視, インスタンス単位のローカル DNS, バイナリ TCP の半閉鎖, HTTP リダイレクト/ストリーム読取/中止. 正確なソース, APK, 両パッケージの UID を結び付け, 失敗記録と既存テスト数および公開範囲を保持
* `改善` 元の7モードの負荷試験順序, DFGの早期停止とアサーションを保持する独立診断を追加. 失敗を再送出する前に上限付きの各プロファイルデータを記録し, 正確なソースと両パッケージのUIDを検証. 過去の結果と互換性件数は変更なし
* `改善` 完全なサンプリングスタックとインライン呼び出し元を調べる独立した上限制の診断を追加し, PC マッピングの有効と無効を固定条件で比較. 元のホットループと判定基準を保持し, profiler 追加情報オプションの最終値を検証. 分類ごとの最初の完全なスタックとバイト上限による省略を記録し, 呼び出し元の識別情報とコンパイラの判断を個別に照合. 互換性の合格数は追加しない
* `改善` JSC サンプリングに実行位置マッピングの有界比較を追加. 同じ 4 段階の処理を再利用し, 確定済み設定を確認して, インライン化の判断と実際の実行階層および終了コード 1 を保持. 第 2 ラウンドでは順序を反転し, 既存テスト, 上限, ネイティブバイナリと対応範囲を維持
* `改善` JSC プロファイラーの再開とデータ消去を調べる固定4段階診断と, 対象関数を実行しない明示的な exit 1 対照を追加. 段階ごとの証拠, 時刻と UID クリーンアップの原記録を保持し, 元の負荷/サンプリングテストや過去の障害再現の扱いは変更しない
* `改善` 独立した有界 DFG サンプリング診断を追加し, 取得ごとの時間, 呼び出し数, フレーム分布と最適化カウンターを記録. サンプル不足時の終了結果と正確なソース/APK/UID 証拠を保持し, 元の負荷テスト, 上限, ランタイムと互換性件数は変更しない
* `改善` ビルドキャッシュと使用を終えたエミュレータのディスク領域を整理する開発者向けガイドを追加し, ランタイムの来歴, テスト成果物, 失敗記録を保持する手順を説明
* `改善` 13 パッチの大ページ JSC 候補を個別に固定: 新しい Bun クリーンビルド 2 回の実終了コードはともに 0 で, 完全な成果物が一致し, 21 個のビルド入力も不変. 元の独立 JSC ライブラリと ICU を再利用し, 新 APK と既存 Binder/7 モード負荷回帰を個別に結び付け, 過去の受け入れ結果やリリース範囲を引き継がない
* `改善` 固定 watch/reload 診断に上限付きの読み取り専用 SIGABRT スナップショットを追加し, 信号配信と予算を維持. ネイティブ ARM64 API 28/31 の追跡あり/なし計 16 観測で 32 回の再読み込みと通常 SIGSYS 24 回を確認し, パッケージと UID を清掃. 再現しなかった元の API 28 中止原因は未解決で, 互換性合格数には加算しない
* `改善` 十二パッチのランタイムと既存33項目を変更せず, native/TRAPの固定watch/reload回帰を追加. ARM64 / 4 KiBの実機4環境で既存項目264/264が成功した一方, 新規モード14/16が失敗し, 32回の再読み込みで28件のFD継承漏れを確認. Sony 5.15のnative対照は成功し, 強制TRAPは失敗. ソースに対応する3組のAPKと初期検証器の修正履歴を保存し, パッケージとUIDの清掃を確認. native修正, 拡張互換性とReleaseの検証は未完了
* `改善` 12 パッチ版の Samsung API 32 回帰を SM-F936U / ネイティブ ARM64 / 4 KiB で完了: 変更のないプローブは 2 回で 66/66, 完全な Binder スイートは 16/16 成功. API 36 と同じ 3 APK を再利用し, pending 信号の 40 チェックポイントと 12 子プロセス観測も成功. 全テストパッケージを削除し, 3 UID の残存プロセスがないことを確認. AVD を操作せず専用 ADB server を終了. 固定スイートの Samsung 2 環境検証が完了し, baseline 7 環境で 462/462 プローブと 112/112 Binder. 広範な runtime, 圧力および Release 検証は未完了
* `改善` 変更のない 12 パッチ版を Samsung SM-A566B / API 36 / ネイティブ ARM64 / ハードウェア 16 KiB ページで検証: 原 33 プローブを 2 回実行して 66/66, 完全な Binder スイートは 16/16 成功. pending 信号の 4 モードで 40 チェックポイントと 12 子プロセス観測を維持し, 最後に各 caller へ 1 回だけ配信. native を再ビルドせず同一 APK を再利用し, アンインストール後に 3 UID の残存プロセスがないことを確認. AVD を操作せず専用 ADB server を終了. baseline 6 環境の合計は 396/396 プローブと 96/96 Binder; ARM64 API 32, 広範な runtime と Release の検証は未完了
* `改善` 12 パッチの大ページ JSC 候補を native x86_64 API 36 の 4 KiB/16 KiB ユーザーページで検証. 83 入力に紐付く同一 APK ペアで元の Binder 32/32 と固定負荷モード 28/28 が成功. 初回の低メモリによるサービス終了は別途保存し, 設定や予算を変更せず同一 APK で完全な再試行が成功. 削除後は両パッケージ UID のプロセスがゼロであることを確認し, x86 ページエミュレーション, Samsung baseline, Release の検証範囲を区別
* `改善` 12 パッチの大ページ JSC 候補を独立して固定し, Bun の新しいクリーンビルド 2 回の一致, 実際の終了コード, 21 項目のビルド入力不変を検証. 元の独立 JSC ライブラリと ICU を正確に再利用し, 過去の候補を保持して隔離 Binder を新しいソース固定へ接続. 元の負荷テスト, 意味検証と制限は変更せず, 端末と Release の受け入れは別途実施
* `改善` 保留中の SIGSYS を伴う spawn の固定テストと独立したシグナルトレースを追加. ネイティブ ARM64 の API 28/31 では新しい 2 モードが各 2 回失敗し, 従来の 31 項目はすべて成功; 8 回のトレースで SI_TKILL の早期配信を確認. 失敗, ソース/APK の対応とクリーンアップ記録を保存し, native バイナリや互換性の表明は変更しない
* `改善` 実行エラーの要約を 10 言語に対応し, 固定エラーコードと制限付き診断詳細を保持. 起動, Android 要件, タイムアウト, 出力上限の説明を同じ Android リソースから生成. キャッシュされたページサイズ拒否を現在の言語で表示し, 診断の切り詰め時に Unicode 文字を分割しないよう改善
* `改善` 互換性の証拠をまとめる自動生成マトリクスを追加し, 全ソースの索引, アーカイブのハッシュ, CIでの差分検出を整備. ランタイム, 端末, スイートごとの結果と失敗, 初期診断を保持し, 新たな端末検証や公式サポート範囲の拡大は行わない
* `改善` 10 パッチの新しい大ページ x86 候補を API 36 のユーザー空間ページ 4 KiB と 16 KiB で検証. 77 入力に結び付けた同一 APK ペアで, 未変更の Binder テスト 32/32 と固定負荷モード 28/28 が成功. 正確なバイト列, 生の結果, 後処理を過去の証拠と分けて保存. x86 の 16 KiB ABI は 4 KiB カーネルページ上のエミュレーションであり, Release や性能の検証ではない
* `改善` 10 パッチ版の大ページ JSC 候補を別のロックに結び付け, 一致する 2 回のクリーン Bun ビルド, 実際の終了コードの保存, 再利用する JSC 入力の完全一致を必須化. 分離 Binder ツールは新しいソース連携ロックを使用し, 過去と公式のバイナリは維持. デバイスと Release の検証は別途実施
* `改善` 最小スクリプト, 症状/原因/対処の確認と必要な問題報告情報をまとめた中国語のトラブルシューティングガイドを追加し, README の全 10 言語からリンク. ランタイム機能は変更なし
* `改善` 変更のない 10 パッチ版の Samsung 回帰を完了: ネイティブ ARM64 の API 32 / 4 KiB と API 36 / 16 KiB で, 同一 APK を使い 31 プローブを各 2 回 (62/62), 全 8 項目の Binder テストを各 2 回 (16/16) 通過. 7 つのネイティブ環境で累計 434/434 プローブと 112/112 Binder に合格. ネイティブの再ビルドや AVD 操作なしでソース, APK, クリーンアップの証拠を固定. JSC rebase, より広い実行時マトリクスと Release の検証は継続
* `改善` 独立した test-only SIGSYS 観測ツールを追加: ネイティブ ARM64 API 28 の 4 回の失敗で pidfd_open を直接特定し, 非追跡の対照も同様に失敗, API 31 の対照は成功. 生の証拠を結び付け, 初版ツールの失敗を保存し, シグナル転送, 改変拒否, クリーンアップを検証; 新ランタイム, Binder, Release の受け入れ結果ではない
* `改善` SIGSYS をブロックした非同期 spawn の固定プローブを 2 件追加し, 元の 29 件の定義と native バイト列を維持. 4 つのネイティブ 4 KiB 環境で 248/248 が成功した一方, Sony API 28 では新しい両モードが各 2 回 exit 159 で失敗 (全体 58/62). 4 件の失敗を別途厳密に保存し, 互換性ゲートは未通過のまま維持. テストパッケージ, UID プロセス, 今回の AVD を削除または終了し, Binder, 16 KiB, Release の新たな受け入れとはしない
* `改善` Samsung SM-A566B / API 36 で FD ハード上限の 4 モードをネイティブ ARM64 16 KiB 上で検証完了. 同一 APK と変更のない 29 項目を 2 回実行し 58/58, ハード上限 8 ケースでネイティブ close_range と強制 TRAP 後のフォールバックが成功. アンインストール後の UID プロセスがゼロであることを確認し, AVD は未操作. 7 環境の合計は 406/406. ネイティブ再ビルド, Binder 再実行, Release 検証は行わない
* `改善` Samsung Galaxy Z Fold4 SM-F936U の実 API 32 / Android 12L, ネイティブ ARM64, 4 KiB ページを検証. 既存 Binder スイートは 2 回で 16/16, 変更のない 29 項目のアプリプローブは 58/58, ハード上限 8 ケースを含めすべて成功. APK, ソース, 生の証拠を正確に紐付け, テスト用 3 パッケージを削除し UID プロセスがゼロであることを確認. AVD は操作せず, ネイティブのバイト列は不変. 新しいハード上限ケースのネイティブ ARM64 16 KiB, 拡張マトリクスと Release 検証は未完了
* `改善` 既存 25 項目とランタイムのバイト列を維持し, Android の FD ハード上限用の固定プローブを 4 項目追加. 5 つのネイティブ 4 KiB 環境で各 2 回 29/29 (計 290/290), ハード上限検証 40 件が成功. ソフト/ハード上限を 128 に下げた後の起動時 CLOEXEC と両 spawn API を検証し, アプリと supervisor の上限は維持. 生の証拠を紐付け, テストパッケージをアンインストールして今回の AVD を終了. FD 70000, 新項目のネイティブ 16 KiB と Release 検証は未完了
* `改善` API 36 x86_64 に独立した有界 JSC 負荷検証を追加: 4 KiB とエミュレートされた 16 KiB ユーザー空間ページで, オフラインの 7 モードが各 2 回成功 (28/28). LLInt/Baseline/DFG/FTL の実サンプル, GC, Wasm, 64 worker の正常終了を確認. 同一 APK で未変更の Binder スイートも成功 (32/32). カーネルの 4 KiB マッピングを別途記録し, 初期結果を保存して本検証用デバイスを後処理. ネイティブバイト列, 安定版の対応範囲, Release 条件は変更なし
* `改善` API 29 と 32 のネイティブ x86_64 / 4 KiB 検証を完了: 各環境 2 回で Binder 32/32 と未変更のアプリプローブ 100/100 が追加で成功し, API 28-32 の x86 Binder バージョン網羅を完了. 生レポート, ソース, クリーンアップの不一致を拒否するアーカイブ処理を追加; 過去の証拠を保持し, ARM64 API 32 と Release は未完了のまま, 今回起動した 2 台の AVD のみ終了
* `改善` 本番サービスと既存の全 8 項目 Binder テストを再利用する, 独立パッケージの任意 test-only プラグインを追加. 固定された 9 パッチ版 Bun で ARM64 16 KiB を含む 9 つのネイティブ環境が各 2 回成功 (144/144). APK/ソースの対応とクリーンアップ証拠を保存し, 安定版の対応範囲は拡大しない
* `改善` ランタイムのバイト列と既存の 24 項目を変更せず, 内部 lchmod/fchmodat2 用の固定オフライン CLI テストを追加: ARM64 16 KiB を含む 6 つのネイティブ環境で 25 項目が各 2 回成功 (300/300). 権限変更, 再リンク, no-follow, 無視される EIO, SIGSYS による到達確認と制限付きスレッド回収を検証. 初期のテスト実装失敗を保存し, テストパッケージを削除して本作業の AVD を終了. 完全な実験版 Binder と Release の検証は未完了
* `改善` 9 パッチの実験版 Bun を Samsung のネイティブ ARM64 / API 36 / 16 KiB で, 同一 APK と変更のない 24 項目のスイートを用いて検証: 2 回で 48/48, 48 件のパス検証に成功し, 12 件のルート外要求でテスト用センチネルを拒否. テストパッケージを削除し UID プロセス残留なし, AVD の起動や終了なし. 実験版の完全な Binder, Release, x86_64 16 KiB の検証は未完了
* `改善` 64 ビットのネイティブライブラリの 16 KB ページアラインメントをビルド時に検証, manifest 契約の検査と JSON レポートに対応
* `依存関係` オンラインの platform-versions プラグインをリポジトリ指定の 1.8.0 に合わせ, native-alignment は変更しない
* `依存関係` AutoJs6 ホスト build 5280 の共有 bun-runtime-api AAR (AAR メタデータがコンパイル SDK 37 を要求) を利用できるよう compileSdk を 37 に引き上げ; minSdk 33 と targetSdk 36 は変更なし

# v0.2.1

###### 2026/09/10

* `ヒント` 未公開の開発スナップショット. 正式プラグインの要件は引き続き Android 13 (API 33) 以降
* `修正` 固定した MIT の FD 相対フォールバックで, openat2 が使えない環境でも実験版の静的ディレクトリ配信を維持: パス要素を固定し, ルート内リンクを解決, ルート外リンクとマジックリンクを拒否し, 探索/エラー/FD 所有を制限; 通常の Bun.file/node:fs アクセス, 公式ランタイムのバイト列, Android 13 の最低要件は変更なし
* `修正` 固定された MIT パッチで実験ランタイムの Linux spawn FD フォールバックを修正: 固定スタックバッファと生の syscall で実際の記述子を列挙し, 引き下げ後のソフト/ハード制限や旧上限 65536 を超える FD に対応, 分離が不完全なら exec 前に制御されたエラーを返す; vfork/exec, エラー, シンボル, 旧実装との比較回帰を追加し, 公式 Bun ペイロードと Android 13 の下限は変更しない
* `修正` 固定した MIT パッチで実験版 Bun の起動時 CLOEXEC フォールバックを修正: fd 番号に上限を設けず開いている記述子を列挙し, fd 0-3 を保持して, マーク処理を完了できなければ終了; ネイティブのエラー/境界テストを追加し, ビルド入力の検証と runtime の受け入れを分離. 公式 runtime と Android 13 の最低要件は変更なし
* `修正` 公式プラグインのタイムアウト, キャンセル, 出力上限時の後処理を, 固定された読み取り専用の監督プロセスで修正: 無視された SIGTERM を SIGKILL にエスカレートし, 直接の Bun 子プロセスの終了を待って残りの出力を回収; Bun 1.4.0 と Android 13 の最低要件は変更なし
* `修正` 共有 SupervisedProcess を元のソースからコンパイルし, 固定された監督プロセスを同梱して patched Bun 独立プローブの終了処理を修正; schema 2 のビルド記録でソース, ツールチェーン, 監督プロセスのバイト列を結び付け, 終了まで出力の読み取りを維持
* `改善` ABI ごとに同一バイトのクリーンビルド 2 回と, ネイティブ 4 KiB の 5 環境で変更のない 24 項目を各 2 回検証し 240/240 成功: 以前失敗したルート外アクセスの 60 断言はすべて拒否となり, 通常配信も動作. GCC/Clang と GCC ASan/UBSan が成功し, テストパッケージと起動した AVD を清掃. 過去の失敗は保持し, 新版のネイティブ ARM64 16 KiB, 完全な Binder, Release 検証は未完了
* `改善` 以前の失敗ベースライン (a260ef308): 実験用ランタイムを変更せず openat2 のディレクトリ制約を調べる 24 番目のプローブを追加: 4 KiB のネイティブ 5 環境で各 2 回 23/24. 元の 230 観測は成功するが, 新たな 10 件の失敗で相対/絶対/マジックリンク経由の設定ルート外テストデータ読み取りを 60 回記録. アサーションを緩和せず失敗を保存. クラッシュ, ハング, テスト UID の残存プロセスはなく, 起動した AVD は終了済み. ネイティブ修正は未実施
* `改善` fchmodat2 のソース監査を訂正: 内部 sys::lchmod は大文字の SYS_FCHMODAT2 を使用する一方, Android の node:fs の公開 lchmod エクスポート 2 つは全 10 回で存在しない. パッケージ実行ファイルのリンク処理にある内部フォールバックや依存関係のインストールは未実行. 過去の報告を保持し, 配布は引き続きブロック
* `改善` 実験用ランタイムのバイト列を変更せず syscall スイートを 23 項目に拡張: 4 KiB のネイティブ 5 環境で各 2 回成功 (230/230). raw TRAP→ENOSYS を 60 回, EIO 対照付きコピー/待機フォールバックを 16 回検証. カーネル/ポリシーに制限される API 28 の 4 件は分岐到達の証拠から明示的に除外し, 従来の全アサーションと履歴を保持, テストパッケージと起動した AVD を後処理. syscall/Binder の完全検証と新しいネイティブ 16 KiB 検証は未完了
* `改善` spawn 修正を 6 つのネイティブ環境で検証: 同じ 20 項目が arm64 API 28/31/33/35 と x86_64 API 33 (4 KiB), Samsung arm64 API 36 (16 KiB) で各 2 回成功し, 合計 240/240. 両 ABI は 2 回のクリーンビルドで再現し, 強制終了 36 ケースも成功. テストパッケージを削除し, この作業で起動した AVD を終了. 過去の失敗記録を保持し, 実験版 Binder 全体と Release の検証は引き続き未完了
* `改善` Samsung Remote Test Lab SM-A566B (API 36) でネイティブ ARM64 16 KiB 実行を検証: 公式 Bun と固定した supervisor を使う v0.2.1 開発版 arm64 専用 APK が Binder 全 8 テストに 2 回とも成功. プロセス再起動, インストール済みファイルのハッシュ, 強制終了 10 ケースを含む. ソース/APK/ログの対応を記録してテストパッケージを削除し, Release と x86_64 の検証は別に維持
* `改善` 以前の失敗ベースライン (c240d6c68): 同じネイティブ ARM64 16 KiB 端末で未変更の実験用 runtime を 2 回とも 19/20 と記録: ネイティブ close_range, 起動時のフラグ設定, ライフサイクルは成功するが, TRAP 強制と RLIMIT_NOFILE 低下時の既知の spawn fd 継承不具合は残る. 2 件の失敗を保持し, 完全な実験用 Binder や runtime の検証完了は表明しない
* `改善` 以前の失敗ベースライン (c240d6c68): RLIMIT_NOFILE を下げる対照テストを追加し, 実験用プローブを 20 項目に拡張: API 28/31/33/35 のネイティブ arm64 実機 4 台は各 2 回 18/20, API 33 ネイティブ x86_64 AVD は各 2 回 19/20, すべて 4 KiB ページ. 既存の 180 観測は引き続き成功; 新たな 18 件の失敗で, soft limit を 128 に下げると両 spawn API が fd 256 を子に継承することを確認. 失敗, 制限の復元と後始末を記録し, runtime のバイト変更や修正完了の主張は行わない
* `改善` x64 Windows 向けに ARM64 16 KiB テスト環境を説明: VMware や WSL 単独ではネイティブ ARM64 Android を提供できない. 全システムのソフトウェアエミュレーションを区別し, Samsung のリモート 16 KiB 実機と RDB/ADB を候補に提示. 実際の空き状況と権限の確認が必要で, 新たな実機検証済みとはしない
* `改善` 以前の 18 項目の結果: FD/SIGSYS プローブを 5 項目追加し, 起動修正を検証: API 28/31/33/35 のネイティブ arm64 実機 4 台と API 33 ネイティブ x86_64 AVD が各 2 回とも 18/18, 合計 180/180 に成功; 両 ABI は各 2 回のクリーンビルドでバイト単位で一致. 旧 17/18 失敗レポートを保持し, 公式 runtime と Android 13 の最低要件は変更なし. 完全な実験版 Binder とネイティブ 16 KB 実行は未検証
* `改善` corresponding-source manifest の schema 2 で監督プロセスのソース, 固定 NDK のビルド手順, ABI ごとのハッシュを結び付け, ソースアーカイブ内のファイルを厳密に検証; v0.2.0 の公開アセットは変更なし
* `改善` 再現可能な patched Bun 用に独立したテスト専用 APK ビルダーと端末明示型ランナーを追加. ソース/APK/runtime の厳密な検証, 一時テスト署名, サイズ制限付き機械可読レポートに対応
* `改善` API 28, 31, 33, 35 のネイティブ arm64 端末でアプリプロセスの全 13 項目が 2 回とも成功; SIGTERM を無視するタイムアウト, 出力上限, 準備完了後のキャンセル計 24 回で子プロセスと監督プロセスの終了および作業領域の削除を確認. 元の 10/12 失敗レポートは保持し, 実験版 Binder 全体の成功や Android 対応範囲の拡大は主張しない
* `改善` 公開済み v0.2.0 の APK/ソース資産検証と署名済み端末受け入れ結果を記録. 公開タグを書き換えず, Android/16 KB 互換性の範囲も拡大しない
* `依存関係` オンラインのビルドプラグイン autojs6-platform-versions を 1.7.3 から 1.7.4 に更新し, リポジトリのバージョン要件も同期

# v0.2.0

###### 2026/09/08

* `ヒント` 本バージョンは最低システム要件を Android 14 から Android 13 (API 33) に引き下げました. Android 9 から 12L (API 28 から 32) は引き続き未対応で, patch 版 Bun runtime が移植性検証を通過するまでお待ちください
* `修正` Release アセット検証を強化: WebKit アーカイブのサイズと SHA-256 をロック値と直接照合し, apksigner の出力形式の違いに対応
* `修正` インストール済み runtime の ABI を ABI table の iteration 順ではなく locked payload の SHA-256 から識別し, prewarming で最小 JavaScript smoke test を実行して使用不能な runtime を user script 開始前に拒否
* `修正` Android が 4 KiB を超える page を使用する場合, pinned JavaScriptCore の 4 KiB page-size ceiling に原因を特定した既知の非互換な公式 x86_64 runtime を process 起動前に拒否し, 決定的な Bun abort を有界診断に置換
* `改善` 最低システム要件の引き下げ: 固定された公式 Bun 1.4.0 Android payload をそのまま使用し, サポート下限を Android 14 (API 34) から Android 13 (API 33) に緩和してより多くのデバイスをカバー
* `改善` 旧バージョンで動作しない根本原因を特定: Android 13 以降はシステムの seccomp が Bun の呼び出す raw `close_range` syscall を許可する一方, API 31 実機での失敗により API 28 から 32 は Bun 本体の修正が必要で, manifest の変更だけでは解決できないことが判明
* `改善` 将来の Android 9+ 対応への基盤づくり: 正確に再現可能な Bun ソース patch 方式 (6 個の patch) を確立し, ビルド入力を固定 (NDK とコンテナーを固定, 22 個の Android release アクティブ依存関係); これは独立した experimental line を確立するもので, 現行パッケージの official runtime は変更しません
* `改善` パッケージ品質チェックの強化: すべての Debug および Release APK で 16 KB ZIP alignment, 正確な ABI 内容, 固定 Bun payload のサイズと SHA-256 を検証し, Android 13 テスト端末でインストール済み payload のバイトを照合
* `改善` サプライチェーンの強化: 19 個の Bun source archive と 17 個の toolchain ダウンロードの正確なバイトを固定し, 181 個の Cargo と 172 個の Bun registry integrity エントリーを棚卸しし, 上書きを拒否する materializer と `buildReady` ゲートで保護されたデュアル ABI ビルド preflight を追加
* `改善` コピーして実行できるサンプル集を拡充: ネットワーク fetch, プライベートワークスペースのファイル入出力, stdout/stderr ストリーミング, より実用的な TypeScript 型のコメント付きサンプルを追加し, 先頭行の `"bun";` ディレクティブと単一ソースおよびインストール禁止の境界を文書ゲートで検証
* `改善` PAGE_SIZE=16384 を強制した Android 16 (API 36) AVD で 16 KB execution を検証: `arm64-v8a` single-ABI APK は `libndk_translation` 経由で Binder instrumentation 全 5 件に成功しましたが, native `x86_64` payload は最小 script でも exit code 134 で abort するため, 一般的な 16 KB 対応は表明しません
* `改善` Android 9+ experimental build の Cargo supply chain を閉じる: crates.io archive 全 181 件 (26,354,160 bytes) を lock して実体化し, file checksum 付き directory source を生成; 固定 Cargo が空の `CARGO_HOME` で Bun workspace 全体を `--locked --offline` で読み込めることを確認しました. この結果は Cargo input のみを対象とし, 他の build input を単独で閉じるものではありません
* `改善` 同 supply chain の Bun registry 部分を閉じる: 172 件の lock reference を Linux x64 用の一意な npm archive 125 件 (31,498,870 bytes) に解決し, 固定 tarball だけから最小 cache を再構築; network 無効かつ cache 読み取り専用の固定 Ubuntu container で 3 回の frozen install をすべて通過しました. 信頼される postinstall を持つ依存は `esbuild@0.21.5` だけです
* `改善` patched runtime を配布せずに再現可能 build gate を完了: host の `.deb` archive 155 件 (422,223,096 bytes) を再現可能な OCI image として固定し, Cargo closure を一意な archive 206 件へ拡張; 2 つの 64-bit ABI を network 無効の clean 環境で各 2 回 build して byte-for-byte 一致を確認し, pure Node ELF audit も固定しました. API 28/31 の直接 shell probe は成功しましたが, APK と application process の gate は未完了です
* `改善` 検証可能な対応 source の Release assets を実装: source を APK から分離して同じ Release に置き, 正確な Bun/WebKit/JSC, native 19 件, Cargo 206 件, npm 125 件の source archive, patch, build/relink 手順, 公開 license notice を梱包; 大容量 asset は 1.9 GB で分割し, machine-readable manifest と SHA256SUMS で APK/runtime/source の bytes を結合し, GitHub SHA-256 がすべて一致した後だけ draft を公開します; これは自動技術検証の記録であり, 法的承認の主張ではありません
* `依存関係` Release 版 R8 が共有 Parcelable contract class を保持するよう Kotlin Parcelize runtime を追加

# v0.1.0

###### 2026/09/01

* `ヒント` 初回リリース: 各実行は独立したスクリプトファイル 1 つを実行します. AutoJs6 の内蔵関数, Java bridge, 複数ファイルのプロジェクト, 相対パス import はまだ利用できません
* `機能` 独立した `bun` エンジンを追加: スクリプトの 1 行目に `"bun";` と書くだけで公式 Bun 1.4.0 Android executable により JavaScript と TypeScript を実行. 実際のコマンドは `bun run --no-install <source>` で, 依存関係の自動インストールは行いません
* `機能` 実行出力をリアルタイムで返送: stdout と stderr は有界の oneway Binder callback によりチャンク単位でストリーミングされ, 最終結果は状態と診断情報のみを報告し, 完全な出力ストリームは含みません
* `機能` 実行を制御可能に: スクリプトは隔離された `:bun_runtime` プラグインプロセスで実行され, 明示的なキャンセル, 60 秒のデフォルト timeout, runtime 情報の照会, prewarming に対応
* `機能` `arm64-v8a` と baseline `x86_64` の公式 64-bit Android payload, および単一 ABI と `universal` パッケージを提供
* `機能` 完全なプラグイン体験を提供: プラグイン検出, 権限で保護されたアクティベーション (Wake), 完全な PluginInfo metadata, 10 言語のユーザードキュメント
* `改善` バージョン管理された Binder contract を採用し, ParcelFileDescriptor でソースを転送. ソース上限 16 MiB, 合計出力上限 8 MiB
* `改善` Android の読み取り専用 native library ディレクトリーから Bun を起動し, 固定 release archive とパッケージ済み binary のサイズ, SHA-256, ELF 属性を検証
* `改善` パッケージされた 2 つの executable の PT_LOAD alignment がいずれも 16 KB 以上であることを検証しつつ, 実際の 16 KB Android 環境でのテストが未完了であることを正直に記載
* `改善` 検証済み JSON ソースから README, プラグインセンター説明, 内蔵 changelog を生成し, ビルド, Markdown, runtime artifact の CI チェックを追加
* `改善` 最低バージョンを暫定的に Android 14 (API 34) に設定: API 31 実機では Bun の `close_range` syscall が seccomp により `SIGSYS` で強制終了され, Sony 製 API 33 端末 1 台は予想外に通過したものの移植性の証明には不十分で, API 35 実機での JS と TS の Binder 往復テストは通過
