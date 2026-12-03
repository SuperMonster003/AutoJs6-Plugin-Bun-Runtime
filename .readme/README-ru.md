<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <img src="https://bun.sh/logo.svg" alt="Bun Runtime" border="0" width="128" />
  </p>

  <p>Запускает JavaScript и TypeScript в независимом движке Bun в изолированном процессе Android</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=534BAE&label=License"/></a>
  </p>
</div>

******

### Языки

******

Текущий README.md доступен на следующих языках:

- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-en.md)
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ar.md)
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-es.md)
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-fr.md)
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ja.md)
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ko.md)
- Русский [ru] # текущий
- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hans.md)
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-TW.md)

******

### Введение

******

Bun Runtime является отдельным плагином, который добавляет в AutoJs6 необязательный современный движок скриптов: [Bun](https://bun.sh/). После установки и включения плагина достаточно поместить `"bun";` в первую строку файла JavaScript или TypeScript, и этот файл выполнит настоящий движок Bun 1.4.0 вместо встроенного Rhino, поэтому современный синтаксис JavaScript, TypeScript и встроенные API Bun, такие как `fetch`, становятся доступными прямо на устройствах Android.

Плагин работает просто: AutoJs6 передает содержимое скрипта плагину, плагин запускает официальный Android executable Bun в собственном изолированном процессе, а вывод и итоговый результат возвращаются в консоль AutoJs6 в реальном времени. Это настоящий Bun, а не псевдоним или слой эмуляции поверх Rhino или Node.js. На Android 17 и новее разрешите доступ к устройствам поблизости перед включением этого плагина в центре плагинов AutoJs6. Разрешением локальной сети также можно управлять на странице настроек плагина. Без разрешения плагин остается выключенным, а автозапуск пропускается без уведомления. Разрешение принадлежит плагину и не зависит от разрешения AutoJs6.

******

### Установка и использование

******

1. Подготовьте окружение: установите AutoJs6 build 5278 (6.8.0) или новее на Android 13 (API 33) или новее.
2. Установите плагин: скачайте и установите подходящий устройству APK со страницы [Releases](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases). Для большинства телефонов и планшетов выберите `arm64-v8a`, для эмуляторов или устройств x86_64 выберите `x86_64`, а при сомнении выберите `universal` (немного больше, работает на обоих).
3. Включите плагин: откройте центр плагинов AutoJs6 и включите Bun Runtime. Если только что установленный плагин показан остановленным, нажмите действие `Активировать`, показанное хостом.
4. Запустите скрипт: поместите `"bun";` отдельной первой строкой файла JavaScript или TypeScript (включая кавычки и точку с запятой), затем запустите файл из AutoJs6 обычным способом.

> Для файлов проекта нужен хост с согласованием архивов рабочего пространства. Тогда скрипты под project.json/package.json могут использовать относительный импорт. Иначе передается один снимок исходника. Зависимости автоматически не устанавливаются (--no-install).

******

### Быстрый старт

******

Сохраните следующее содержимое как файл скрипта и запустите его, чтобы убедиться, что выполнение взял на себя движок Bun:

```javascript
"bun";

console.log(`Bun ${Bun.version}`);
console.log(process.platform);
```

Если все работает, первая строка вывода будет `Bun 1.4.0`, а вторая строка будет `android`.

Файлы TypeScript также выполняются напрямую, без предварительной компиляции и дополнительной настройки:

```typescript
"bun";

type Greeting = { name: string };
const greeting: Greeting = { name: "AutoJs6" };
console.log(`Hello, ${greeting.name} from Bun ${Bun.version}`);
```

Дополнительные комментированные примеры, готовые к копированию и запуску, находятся в [samples/](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/tree/master/samples): сетевые запросы, работа с файлами в приватном рабочем каталоге, stdout/stderr и типы TypeScript. Все примеры соблюдают текущие ограничения одного исходного файла и `--no-install`.

******

### Возможности

******

- Настоящий движок Bun: скрипты выполняет напрямую официальный Android executable Bun 1.4.0, без транспиляции и без передачи другим движкам AutoJs6.
- TypeScript сразу из коробки: файлы TS выполняются напрямую без этапа компиляции и дополнительной настройки, работают современный синтаксис JavaScript, синтаксис ESM внутри одного файла и API Bun, доступные в закрепленной Android-сборке.
- Прозрачное выполнение: вывод, например `console.log`, возвращается в консоль AutoJs6 в реальном времени, а итоговый результат сообщает статус выхода, длительность и то, был ли запуск прерван по timeout или отменен.
- Стабильность и контроль: каждый скрипт выполняется в изолированном процессе плагина, может быть отменен в любой момент и автоматически завершается по timeout, поэтому сбойный скрипт никогда не увлекает за собой AutoJs6.
- Проверяемое происхождение движка: встроенный executable Bun байт в байт соответствует официальному выпуску, а его tag, commit, размер, SHA-256 и свойства ELF проверяются при сборке и в CI.
- Полная локализация: метаданные плагина, инструкции центра плагинов, README и changelog охватывают 10 языков и генерируются из одного проверенного набора источников.
- Преобразования OpenCC и основные API изображений через клиент хоста: чтение пикселей, кодирование, трансформации, поиск цветов и освобождение изображений при завершении; доступ к файлам хоста требует отдельного разрешения, выключенного по умолчанию.
- Bun поддерживает захват экрана с отдельным разрешением, согласием Android, очисткой при отмене/тайм-ауте и повторным запросом.
- Bun screenRecorder сохраняет H.264 MP4 с выбором AAC микрофона, приложений или микширования и снимками во время записи, отдельными разрешениями звука и очисткой при отмене.
- API доступности, операций с приложениями и буфера обмена Bun согласованы с Node.js, с отдельными разрешениями и поддержкой упакованных приложений.
- API файлов и постоянного хранилища Bun с отдельными разрешениями и общим хранилищем Node.js.
- API database/sqlite хоста для Bun и Workers Node.js с параметризованными запросами, транзакциями и сохранением данных.
- Измерения и подписки датчиков для Bun и Workers Node.js с отменой и автоматическим освобождением слушателей.
- Shell хоста с потоковым вводом и выводом, разрешением Shizuku и очисткой процессов для Bun, Node.js и Workers.

******

### Текущие ограничения

******

- Для файлов проекта нужен хост с согласованием архивов рабочего пространства. Тогда скрипты под project.json/package.json могут использовать относительный импорт. Иначе передается один снимок исходника. Зависимости автоматически не устанавливаются (--no-install).
- Глобальные объекты Rhino не добавляются. Используйте явный SDK для документированных API текста, изображений, захвата экрана, UI/Compose, WebView и автоматизации. Неперечисленные API и произвольные объекты Java не поддерживаются.
- Нет моста Java: Bun-скрипты не могут напрямую обращаться к Java-классам или объектам процесса AutoJs6.
- Нет обещания полного toolchain Bun: `bunx`, создание executable на устройстве, runtime C compilation и произвольные native addon не входят в поддерживаемую область.
- Не security sandbox: Bun-скрипт выполняется как доверенный код в процессе плагина и может использовать выданные плагину разрешения, поэтому запускайте только скрипты, которым доверяете.

******

### Частые вопросы

******

#### Почему функции AutoJs6, такие как `click()` и `toast()`, недоступны в Bun-скриптах?

Импортируйте `process.env.AUTOJS6_HOST_CLIENT_MODULE` и дождитесь `createHostClient()`. Хост build 5572 и Bun Runtime 0.3.0 предоставляют `host.app`, `host.accessibility`, `host.clipboard`. Включите отдельные разрешения в центре плагинов; для жестов дополнительно требуется `accessibility.gesture`. Упакованные проекты объявляют те же разрешения. Правила Android для службы доступности и фонового чтения буфера обмена сохраняются. См. [Host API](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/host-api.md). API файлов и постоянного хранилища Bun с отдельными разрешениями и общим хранилищем Node.js. (`host.files`, `host.storage`, `host.storages`; `files.control`, `storage.control`.)

#### Можно ли использовать пакеты npm?

Не путем установки на устройстве. Плагин всегда работает с `--no-install` и никогда не скачивает зависимости. Если сторонняя библиотека действительно нужна, сначала соберите скрипт и его чистые JS-зависимости в один файл на компьютере, например с помощью `bun build`, затем запустите этот файл на устройстве; пакеты, зависящие от native addon, так использовать нельзя.

#### Может ли скрипт импортировать другие файлы проекта через `import`?

Для файлов проекта нужен хост с согласованием архивов рабочего пространства. Тогда скрипты под project.json/package.json могут использовать относительный импорт. Иначе передается один снимок исходника. Зависимости автоматически не устанавливаются (--no-install).

#### Почему минимум Android 13?

Bun вызывает системный вызов Linux `close_range` (syscall 436), которого нет в seccomp allowlist приложений на Android 12L и старее, поэтому процесс Bun завершается сигналом `SIGSYS` (воспроизведено на реальном устройстве с API 31). Android 13 разрешает этот вызов, и тесты на реальных устройствах с API 33 и API 35 прошли. Для поддержки более старых версий нужно патчить Bun; прогресс описан в плане развития.

#### Что происходит при timeout скрипта или слишком большом выводе?

Запуск по умолчанию ограничен 60 seconds; при timeout процесс Bun завершается, а результат помечается как прерванный по времени. Когда суммарный вывод stdout и stderr превышает 8 MiB, запуск завершается ошибкой лимита вывода, а не тихим усечением. В обоих случаях разделите задачу или уменьшите объем вывода.

#### Поддерживаются ли устройства со страницами 16 KB?

16 KB: проверки выравнивания ELF и APK пройдены. На Samsung SM-A566B (Android 16 / API 36, PAGE_SIZE=16384) arm64-only APK разработки v0.2.1 с официальным Bun дважды прошел все 8 тестов Binder без трансляции. Прежний результат ARM64 на x86_64 AVD остается свидетельством только трансляции; нативный x86_64 завершается с кодом 134 даже на минимальном скрипте. Это свидетельство для данного устройства и сборки разработки, а не приемка опубликованного Release APK или общая поддержка 16 KB.

#### Какой APK следует установить?

Большинство телефонов и планшетов используют `arm64-v8a`. Для эмуляторов или устройств x86_64 используйте baseline `x86_64`. При сомнении установите `universal`: он содержит оба ABI, немного больше, но это самый надежный выбор.

#### Где найти помощь с установкой и выполнением?

В [руководстве по устранению неполадок (на китайском)](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/troubleshooting.md) приведены минимальный скрипт, проверки активации, Android, ABI, размера страницы, тайм-аута, вывода и импорта, а также данные для сообщения об ошибке.

******

### Совместимость

******

- Движок: официальный Bun 1.4.0, tag `bun-v1.4.0`, revision `1.4.0+34cbb9a40`, commit [`34cbb9a40b4bd1bd767d134a7065e66c2432a676`](https://github.com/oven-sh/bun/commit/34cbb9a40b4bd1bd767d134a7065e66c2432a676).
- Система: Android 13 (API 33) или новее, официальные 64-bit executable для `arm64-v8a` и baseline `x86_64`. Android 9 по 12L (API 28 по 32) пока не поддерживаются; причина объяснена в частых вопросах выше. Тесты на реальных устройствах с API 33 и API 35 прошли.
- Хост: AutoJs6 build 5278 или новее, версия контракта Bun runtime 1.
- Лимиты одного запуска: исходный код до 16 MiB, суммарный вывод stdout и stderr до 8 MiB, timeout по умолчанию 60 seconds.
- Пакеты: APK для одного ABI меньше при установке, а более крупный APK `universal` содержит оба поддерживаемых ABI.
- Результаты проверок: [генерируемая матрица совместимости (на китайском)](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/compatibility/MATRIX.md) содержит устройства, уровни API, ABI, размеры страниц и результаты каждого записанного набора тестов. Официальные, экспериментальные, транслируемые и неудачные запуски сохраняют собственные границы проверки; эти отчеты не расширяют заявленную поддержку.

******

### Разрешения и целостность

******

- Отдельный закрепленный супервизор только для чтения обрабатывает тайм-аут, отмену и лимиты вывода, даже если скрипт игнорирует SIGTERM. Он ожидает завершения непосредственного дочернего Bun; это не песочница и не диспетчер произвольных отсоединенных потомков.
- Экспортированные компоненты активации (Wake), info и runtime защищены `org.autojs.permission.PLUGIN`, и AutoJs6 по-прежнему выполняет обычные проверки авторизации плагинов.
- Снимок скрипта размещается в приватном каталоге для каждого запуска, а executable Bun стартует из read-only native library directory Android и не копируется в доступное для записи хранилище.
- Repository lock фиксирует и официальные release archive, и binary, упакованные в APK; CI до сборки отклоняет любое расхождение размера, SHA-256 или свойств ELF.
- Плагин объявляет доступ в Интернет, поскольку доверенные Bun-скрипты могут использовать сетевые API, например `fetch`. Плагин не является sandbox; запускайте только скрипты, которым доверяете.

******

### Ошибки выполнения и их устранение

******

Сообщения используют настройку языка Android для плагина. Низкоуровневые диагностические сведения и вывод Bun могут оставаться на английском языке.

- Если Bun Runtime не активирован или не включен, откройте Центр плагинов в AutoJs6, авторизуйте и включите плагин, затем используйте действие активации, если оно доступно в хосте.
- Официальному плагину требуется Android 13 (API 33) или новее. Он не работает на Android 9-12L; снижение требования в манифесте не делает среду выполнения совместимой.
- `TIMEOUT`: Время выполнения Bun истекло. Сократите задачу или измените время ожидания в допустимых пределах.
- `OUTPUT_LIMIT`: Вывод Bun превысил заданный предел в байтах. Уменьшите вывод stdout и stderr, затем запустите скрипт снова.
- `RUNTIME_UNAVAILABLE`: Bun Runtime недоступен. Проверьте совместимость устройства и переустановите плагин, если его файлы неполны.

******

### Интерфейс плагина

******

Этот раздел предназначен для разработчиков хоста AutoJs6 и плагинов; обычные пользователи могут его пропустить. Стабильные идентификаторы и лимиты таковы:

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

`BunRuntimeService` обнаруживается по action `org.autojs.plugin.bun.RUNTIME` и category `bun`. Он получает исходный код через `ParcelFileDescriptor` и execution ID в запросе, затем выполняет `bun run --no-install <source>`, пока синхронный вызов `runScript` остается активным. Stdout и stderr отправляются только ограниченными фрагментами через oneway callback. Возвращаемый terminal Bundle и событие `finished` содержат только статус и краткую диагностику, но не полные потоки вывода, поэтому каждая транзакция Binder остается ниже лимита размера. Service поддерживает явную отмену и предварительный прогрев и работает в `:bun_runtime`.

16 KB: проверки выравнивания ELF и APK пройдены. На Samsung SM-A566B (Android 16 / API 36, PAGE_SIZE=16384) arm64-only APK разработки v0.2.1 с официальным Bun дважды прошел все 8 тестов Binder без трансляции. Прежний результат ARM64 на x86_64 AVD остается свидетельством только трансляции; нативный x86_64 завершается с кодом 134 даже на минимальном скрипте. Это свидетельство для данного устройства и сборки разработки, а не приемка опубликованного Release APK или общая поддержка 16 KB.

******

### План развития

******

План развития отвечает на два вопроса: что работает сейчас и что будет дальше. Отмеченные пункты описывают фактическое поведение текущей версии; неотмеченные пункты (многофайловые проекты, мост возможностей AutoJs6, более широкая поддержка версий Android, обновления Bun и другое) являются планами, а не обещанием текущей поддержки.

- [Открыть ROADMAP.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/ROADMAP.md)

******

### История выпусков

******

#### v0.23.0

_2026/12/03_

- `Функция` host.camera согласован с модулем camera скриптов AutoJs6 (требуются 3-Prism Camera 1.0.0 или новее и AutoJs6 6.8.1 или новее): список объективов, съемка фото, открытие сеанса для покадрового анализа и управления вспышкой, зумом, экспозицией и фокусом, результаты возвращаются через Promise; каждый кадр освобождается автоматически после завершения обратного вызова, а если скрипт не успевает, новые кадры заменяют старые и учитываются как отброшенные; нужно только новое разрешение camera.control: для анализа кадров и фото разрешения на изображения не требуются (фото освобождаются через host.camera.recycle); samples/camera-frames.bun.js показывает покадровый анализ и съемку фото
- `Функция` При закрытии сеанса камеры событие close сообщает причину (script, host, pluginUi, cameraDisconnected, policy, error); если пользователь забирает камеру в интерфейсе 3-Prism Camera (pluginUi), текущее выполнение завершается, как и в скриптах AutoJs6
- `Функция` host.video / host.audio согласованы с модулями video / audio скриптов AutoJs6 (требуется AutoJs6 6.8.1 или новее; для обработки, например обрезки и конвертации, также нужен 3-Slate Studio): запись экрана и звука, сведения о медиафайле, обрезка, склейка, изменение скорости, перекодирование, извлечение кадров, преобразование в GIF, микширование, субтитры и другие методы, а также их формы Async возвращают Promise; onProgress в параметрах получает ход выполнения, а onStop вызывается после окончания записи; нужно новое разрешение mediastudio.control, для записи экрана также разрешения screen.capture и screen.record, для записи звука микрофона (включая audio.record) также разрешение screen.record.microphone, а для записи воспроизводимого звука также разрешения screen.capture и screen.record.playback
- `Функция` host.speech.prepare / prepareAsync / release и host.speech.resident согласованы с модулем speech скриптов AutoJs6 (требуется AutoJs6 6.8.1 или новее и версия 3-Macaw Speech с поддержкой предварительной загрузки и постоянного ожидания слова активации): prepare заранее загружает речевые движки, с keepLoaded они остаются загруженными после завершения скрипта, а release возвращает удержанные движки; host.speech.resident читает и записывает слова активации для постоянного ожидания и их действия, включает и выключает постоянное ожидание и принимает срабатывания через on('hit'); достаточно существующего разрешения speech.control, все результаты возвращаются как Promise, а если плагин или AutoJs6 их не поддерживает, вызовы отклоняются с FEATURE_UNAVAILABLE и host.speech.resident.enabled равно false
- `Функция` host.pdf согласован с модулем pdf скриптов AutoJs6 (требуются 3-Paper PDF 1.0.0 или новее и AutoJs6 6.8.1 или новее): чтение сведений, текста, оглавления и изображений, поиск, отрисовка страниц в изображения, объединение (displayNames в параметрах задает заголовок каждого файла в оглавлении), разделение, извлечение, удаление, перестановка и поворот страниц, создание PDF из изображений, текста или HTML, шифрование и расшифровка, открытие документов и просмотрщика и другие методы, а также их формы Async возвращают Promise, который можно отменить через cancel(), signal (AbortSignal) или timeoutMs (миллисекунды) в параметрах (если заданы signal и timeoutMs, срабатывает то, что наступит раньше), а onProgress в параметрах получает ход выполнения; text возвращает {texts, pages, sources}, массив оглавления, который возвращает outline, содержит также truncated, равный true, если оглавление было слишком большим и вернулось только его начало, а render по умолчанию записывает файл PNG или возвращает Base64, если encoding равен 'base64', при этом результаты записи файлов содержат рядом с warnings (предупреждения на английском) ещё и warningCodes, постоянный код каждого предупреждения, чтобы показывать свой текст по коду (нужен 3-Paper PDF 1.1.0, с более ранними версиями null); нужно новое разрешение pdf.control, а для распознавания страниц через OCR также разрешение ocr.control
- `Функция` В host.pdf появились методы скриптов AutoJs6 для чтения и заполнения форм (forms, fillForm), водяных знаков (watermark), колонтитулов и номеров страниц (stamp), добавления текстового слоя (addTextLayer), сжатия (compress), изменения сведений о документе (setInfo) и оглавления (setOutline) и создания PDF с поиском по тексту (makeSearchable), а также их формы Async, в том числе у открытых документов (требуется 3-Paper PDF 1.1.0 или новее; с 1.0.0 они отклоняются с UNSUPPORTED и подсказкой обновиться); они используют разрешение pdf.control, а makeSearchable также разрешение ocr.control; поля с именами signal или timeoutMs в values метода fillForm заполняются как поля формы и не считаются параметрами отмены
- `Функция` Аргументы host.pdf больше 32 KiB автоматически передаются в AutoJs6 через закрытый временный файл плагина, поэтому можно записать обратно длинное оглавление или создать PDF из длинного текста; аргументы занимают примерно до 16 MiB, при превышении возникает ошибка с указанием предела (требуется AutoJs6 6.8.1 или новее)
- `Функция` host.xlsx согласован с модулем xlsx скриптов AutoJs6 (требуются 3-Tally Sheet 1.0.0 или новее и AutoJs6 6.8.1 или новее): чтение и запись таблиц xlsx, xls, csv и tsv, добавление строк, преобразование форматов, объединение, разделение и удаление дубликатов, шифрование и расшифровка, открытие книг для правки ячеек, стилей, объединённых ячеек, условного форматирования и проверки данных, потоковая запись больших таблиц, открытие просмотрщика таблиц и другие методы, а также их формы Async возвращают Promise, который можно отменить через cancel(), а onProgress в параметрах получает ход выполнения; sheet.eachRow вызывает функцию для каждой порции строк или читает порции через for await, а даты читаются и записываются как Date; нужно новое разрешение xlsx.control, которое покрывает чтение, запись файлов и просмотрщик
- `Функция` Листы host.xlsx имеют динамические свойства index, rows, cols и dimension, как в скриптах AutoJs6, и каждое чтение возвращает Promise с текущим значением; сеансы просмотрщика таблиц имеют те же члены событий, что и в скриптах AutoJs6 (emit, emitSticky, prependListener, listeners, setMaxListeners и др.); при потоковой записи вызовы без await тоже выполняются в порядке скрипта, а после сбоя отправки или её отмены через cancel() повторно отправляются только строки, которые плагин ещё не принял, поэтому ни одна строка не записывается дважды
- `Функция` В host.xlsx появились методы скриптов AutoJs6 для заполнения шаблонов (fill), преобразования листов в изображения (renderImage, в том числе на открытых листах), добавления, чтения, изменения и удаления диаграмм листа (addChart, charts, updateChart, removeChart) и добавления диаграмм при потоковой записи (writer.addChart), а также их формы Async (требуется 3-Tally Sheet 1.1.0 или новее; с 1.0.x они отклоняются с UNSUPPORTED и предложением обновиться); без пути вывода renderImage возвращает изображение, как в host.images, которое освобождается через host.images.recycle; этим методам тоже достаточно разрешения xlsx.control; с 3-Tally Sheet 1.1.0 можно также читать и записывать таблицы ods (кроме потоковой записи)
- `Функция` XlsxError в host.xlsx, как и в скриптах AutoJs6, содержит свойства cause, sheet и ref, если они известны; когда renderImage отклоняется с LIMIT_EXCEEDED из-за выхода за пределы одного изображения, свойство maxScale указывает наибольший масштаб (scale), при котором изображение помещается
- `Функция` Параметр format метода host.xlsx.fill для выбора выходного формата (xlsx, xlsm, xls или ods), имеет приоритет над расширением выходного пути
- `Улучшение` Получение и освобождение кадров анализа камеры не учитываются в лимите 1024 вызовов хоста на одно выполнение, поэтому длительный анализ из-за него не прерывается
- `Улучшение` Вызовы, которые проверяют ход выполнения и результаты во время записи и обработки, не учитываются в лимите 1024 вызовов хоста на одно выполнение, поэтому длительная запись или обработка из-за него не прерывается
- `Улучшение` TypeScript-объявления host.video / host.audio (генерируются из объявлений плагина Node.js) сверены с параметрами 3-Slate Studio по пунктам: параметры и результаты каждого метода и поля временной шкалы compose получили точные типы, редактор может подсказывать и проверять их; формы, которые плагин не принимает (формат webp у frames, height у frame / thumbnail, строка dither у toGif), удалены из объявлений, а flip принимает both; без указания размера host.video.record берет размер по умолчанию, подходящий для кодировщиков H.264 устройства
- `Улучшение` TypeScript-объявление host.images.getScreenCaptureOptions дополнено свойствами shared и participants (требуется AutoJs6 6.8.1 или новее), которые показывают, использует ли это выполнение сеанс захвата экрана совместно с другими скриптами, выполнениями или веб-страницами, и сколько участников у сеанса сейчас
- `Улучшение` Объявления TypeScript для host.speech (созданные из объявлений плагина Node.js) получили новые параметры и поля 3-Macaw Speech 1.7.0 (требуется AutoJs6 6.8.1 или новее): параметр timestamps распознавания, listen и thenListen у wake со словами с отметками времени (words) в результатах, autoYield у wake (уступать микрофон, пока записывает другое приложение), autoYield у host.speech.resident.set и paused / autoYield, которые возвращает get, код ошибки MICROPHONE_BUSY и названия возможностей speechTimestamps, speechPause и speechAutoYield; приостановка и возобновление пробуждения есть только в скриптах AutoJs6, в host.speech таких членов нет
- `Улучшение` В упакованных приложениях, собранных AutoJs6 6.8.1 или новее, host.gallery, host.camera, host.terminal, host.installer, host.plugins.tools и host.yolo недоступны (эти модули есть только в AutoJs6) и ведут себя так же, как в скриптах AutoJs6: isAvailable возвращает false, terminal.state возвращает 'unavailable', installer.status возвращает {available: false, reason}, installer.authorizer.available и plugins.tools.list / providers возвращают пустой массив, а остальные методы отклоняются с PACKAGED_APP_UNAVAILABLE, независимо от того, установлен ли на устройстве соответствующий плагин
- `Улучшение` В упакованных приложениях, собранных AutoJs6 6.8.1 или новее, host.video / host.audio могут только записывать, у host.files.batchRename остаются только методы истории (обработка и переименование требуют плагинов, которые используются только в AutoJs6), а поведение совпадает со скриптами AutoJs6: isAvailable у video / audio возвращает false, cancelAll возвращает 0, batchRename.isAvailable возвращает false, history возвращает пустой массив, deleteHistory возвращает false, clearHistory возвращает 0, undo отклоняется с UNDO_UNAVAILABLE, а остальные методы отклоняются с PACKAGED_APP_UNAVAILABLE, независимо от того, установлен ли на устройстве соответствующий плагин
- `Улучшение` Инструкция в центре плагинов переписана и разделена на пять частей: начало работы, основные возможности, использование в скриптах, требования и частые вопросы
- `Улучшение` Ссылки на документацию AutoJs6 в инструкции центра плагинов, README и комментариях TypeScript-объявлений (host-client.d.mts) теперь ведут на GitHub Pages (supermonster003.github.io/AutoJs6-Documentation)

#### v0.22.0

_2026/11/01_

- `Функция` Bun.file и node:fs могут читать и записывать общее хранилище (например, /sdcard): плагин теперь объявляет "Доступ ко всем файлам", который нужно разрешить в системных настройках; при EACCES / EPERM для общего хранилища AutoJs6 показывает сообщение с переходом к настройкам не более раза за запуск, не меняя саму ошибку
- `Функция` Функции host util, species, s13n, cvt, fmt, jsox, pinyin и глобальные функции данных согласованы со скриптами AutoJs6
- `Функция` Члены host colors / Color, files, zip, mime, запись времени, storages и mediainfo согласованы со скриптами AutoJs6; глобальные open, Color, axios, dayjs, pangu, cheerio и i18n
- `Функция` Модули host app, shell, shizuku и ShellProcess согласованы со скриптами AutoJs6 и возвращают результаты через Promise
- `Функция` Члены host autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build и расширения notifications согласованы со скриптами AutoJs6; host.global.install() устанавливает глобальные системные функции и R в globalThis
- `Функция` Члены host device, sensors и media согласованы со скриптами AutoJs6
- `Функция` Члены host ui, floaty, web, compose, terminal, toast и console согласованы со скриптами AutoJs6, интерфейсы отображаются в AutoJs6; нужны новые разрешения terminal.control, floaty.control, floaty.raw и floaty.touch
- `Функция` Члены host automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector и обработчики клавиш/касаний events согласованы со скриптами AutoJs6; нужны новые разрешения accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control и yolo.control
- `Функция` Члены host colors.theme, gallery (требуется 3-Maple Image), files.batchRename (требуется Batch Rename), speech.speaker, speech.diarize, speech.detectLanguage и speech.tag; нужны новые разрешения theme.control, gallery.control и batchrename.control, отключенные по умолчанию; упакованные приложения с независимой подписью не могут вызывать 3-Maple Image и Batch Rename
- `Функция` Объекты Flow предоставляют await() и sync(timeout), оба возвращают Promise и используются как await chain.sync(); превышение timeout (миллисекунды) отклоняет Promise с TIMEOUT, но поток продолжает работу, как в скриптах AutoJs6
- `Исправление` waitFor сеанса terminal с последующим немедленным write мог пропустить быстрый эхо-вывод и завершиться по тайм-ауту
- `Исправление` Вызов web.cancelFileChooser() сразу после chooseFiles() мог оставить окно выбора файлов открытым
- `Исправление` Относительные пути files.open, files.toFile и zip не разрешались относительно каталога скрипта, поэтому соседние файлы не находились
- `Исправление` shell.exec иногда завершался ошибкой ERR_STREAM_DESTROYED для очень быстро выполняемых команд
- `Исправление` WIDTH / HEIGHT и масштабирование setScreenMetrics не использовали полный размер экрана
- `Улучшение` Максимальное число разрешений хоста в одном запросе увеличено с 64 до 128
- `Улучшение` Результаты ocr содержат объект extras только для чтения, а объявления параметров включают useOpenCL, mergeLine и другие параметры распознавания
- `Улучшение` Объявления host.speech.models.list включают updateAvailable и latestVersionCode для проверки новых версий установленных моделей (требуется 3-Macaw Speech 1.4.0 или новее)

#### v0.21.0

_2026/10/22_

- `Функция` Управление задачами ai.agent, события и контекст/результаты зарегистрированных скриптов для Node.js, Bun и Workers с явной авторизацией упакованных приложений

##### Дополнительная история выпусков

- [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/app/src/main/assets/doc/CHANGELOG-ru.md)

******

### Сборка и проверка

******

Git LFS должен материализовать оба закрепленных runtime binary перед проверкой или упаковкой Gradle. Стандартные локальные проверки приведены ниже. Требуются JDK 17 или новее, Node.js и Android SDK 36.

```powershell
node tools\bun-runtime\verify-runtime.mjs
node --test tools\bun-runtime\release\release-asset-common.test.mjs
py .python\generate_markdown.py --check
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug :app:assembleDebugAndroidTest :app:lintDebug
```

******

### Локализация и генерация документов

******

Изменяйте JSON и шаблоны Markdown, затем запускайте `py .python/generate_markdown.py`. Не редактируйте созданные README, changelog или plugin-instruction вручную. `--check` без записи проверяет форму языков, версию, локализованные ресурсы, лишние артефакты и расхождения генерации.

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

### Лицензия

******

Код плагина распространяется по [Mozilla Public License 2.0](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE). Официальный executable Bun содержит код Bun под MIT, статически связанные JavaScriptCore и WebKit под LGPL-2, а также другие компоненты под собственными лицензиями. Применимые Releases публикуют публичное уведомление о лицензиях/relinking и совпадающие assets соответствующих исходников отдельно от APK в том же Release, с машиночитаемым manifest и SHA256SUMS, проверенными автоматизированными техническими тестами. См. [Third-Party Notices](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md) и закрепленный [LICENSE.md](https://github.com/oven-sh/bun/blob/bun-v1.4.0/LICENSE.md) Bun.

******

### Ссылки

******

- Проект AutoJs6: https://github.com/SuperMonster003/AutoJs6
- Официальный сайт Bun: https://bun.sh/
- Закрепленный выпуск Bun: https://github.com/oven-sh/bun/releases/tag/bun-v1.4.0
- Уведомления третьих сторон: https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/16kb.md)
