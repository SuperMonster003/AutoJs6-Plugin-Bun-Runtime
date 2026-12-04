******

### Historial de versiones

******

# v0.23.0

###### 2026/12/05

* `Función` host.camera coincide con el módulo camera de los scripts AutoJs6 (requiere 3-Prism Camera 1.0.0 o posterior y AutoJs6 6.8.1 o posterior): lista las lentes, toma fotos y abre una sesión para analizar fotogramas uno a uno y controlar el flash, el zoom, la exposición y el enfoque, con resultados como Promise; cada fotograma se recicla automáticamente al terminar su callback, y cuando un script se retrasa, los fotogramas nuevos reemplazan a los anteriores y se cuentan como descartados; solo se requiere la nueva autorización camera.control: ni el análisis de fotogramas ni las fotos necesitan autorización de imagen (las fotos se reciclan con host.camera.recycle); samples/camera-frames.bun.js demuestra el análisis fotograma a fotograma y la toma de fotos
* `Función` Al cerrarse una sesión de cámara, el evento close indica el motivo (script, host, pluginUi, cameraDisconnected, policy, error); cuando el usuario toma el control de la cámara en la interfaz de 3-Prism Camera (pluginUi), la ejecución actual termina, igual que en los scripts AutoJs6
* `Función` host.video / host.audio coinciden con los módulos video / audio de los scripts AutoJs6 (requiere AutoJs6 6.8.1 o posterior; el procesamiento como recortar y convertir requiere además 3-Slate Studio): la grabación de pantalla y de sonido, la información multimedia, el recorte, la concatenación, el cambio de velocidad, la transcodificación, la extracción de fotogramas, la conversión a GIF, la mezcla, los subtítulos y los demás métodos, junto con sus formas Async, devuelven Promise; onProgress en las opciones recibe el progreso y onStop se ejecuta al terminar una grabación; se requiere la nueva autorización mediastudio.control, la grabación de pantalla requiere además las autorizaciones screen.capture y screen.record, grabar el sonido del micrófono (audio.record incluido) requiere además la autorización screen.record.microphone y grabar el sonido reproducido requiere además las autorizaciones screen.capture y screen.record.playback
* `Función` host.speech.prepare / prepareAsync / release y host.speech.resident coinciden con el módulo speech de los scripts AutoJs6 (requiere AutoJs6 6.8.1 o posterior y una versión de 3-Macaw Speech que admita la carga anticipada y la palabra de activación permanente): prepare carga de antemano los motores de voz, con keepLoaded siguen cargados después de que termine el script, y release devuelve los motores conservados; host.speech.resident lee y escribe las palabras de activación permanentes y sus acciones, activa o desactiva la activación permanente y recibe las detecciones con on('hit'); basta la autorización speech.control existente, todos los resultados son Promise, y cuando el plugin o AutoJs6 no los admite, las llamadas se rechazan con FEATURE_UNAVAILABLE y host.speech.resident.enabled vale false
* `Función` host.pdf coincide con el módulo pdf de los scripts AutoJs6 (requiere 3-Paper PDF 1.0.0 o posterior y AutoJs6 6.8.1 o posterior): la lectura de la información, el texto, el índice y las imágenes, la búsqueda, el renderizado de páginas como imágenes, la unión (displayNames en las opciones fija el título de cada archivo en el índice), la división, la extracción, la eliminación, la reordenación y la rotación de páginas, la creación de PDF a partir de imágenes, texto o HTML, el cifrado y el descifrado, la apertura de documentos y del visor y los demás métodos, junto con sus formas Async, devuelven Promise que cancel(), un signal (AbortSignal) o timeoutMs (milisegundos) en las opciones puede cancelar (con signal y timeoutMs, gana el primero que llegue), y onProgress en las opciones recibe el progreso; text devuelve {texts, pages, sources}, el array del índice que devuelve outline lleva también truncated, que vale true cuando el índice era demasiado grande y solo se devolvió su comienzo, y render escribe un archivo PNG por defecto o devuelve Base64 cuando encoding es 'base64', y los resultados que escriben archivos llevan, junto a warnings (avisos en inglés), warningCodes, un código fijo por aviso que permite mostrar un texto propio según el código (requiere 3-Paper PDF 1.1.0, null con versiones anteriores); se requiere la nueva autorización pdf.control, y reconocer páginas con OCR requiere además la autorización ocr.control
* `Función` host.pdf añade los métodos de los scripts AutoJs6 para leer y rellenar formularios (forms, fillForm), añadir marcas de agua (watermark), encabezados, pies de página y números de página (stamp), añadir una capa de texto (addTextLayer), comprimir (compress), modificar la información del documento (setInfo) y el índice (setOutline) y crear PDF con texto buscable (makeSearchable), junto con sus formas Async, también en los documentos abiertos (requiere 3-Paper PDF 1.1.0 o posterior; con 1.0.0 se rechazan con UNSUPPORTED y un aviso para actualizar); usan la autorización pdf.control, y makeSearchable requiere además la autorización ocr.control; los campos llamados signal o timeoutMs en los values de fillForm se rellenan como campos del formulario, no se toman como opciones de cancelación
* `Función` Los argumentos de host.pdf de más de 32 KiB llegan a AutoJs6 automáticamente a través de un archivo temporal privado del plugin, de modo que se puede reescribir un índice largo o generar un PDF a partir de un texto largo; los argumentos admiten hasta unos 16 MiB y los mayores fallan con un error que indica el límite (requiere AutoJs6 6.8.1 o posterior)
* `Función` host.xlsx coincide con el módulo xlsx de los scripts AutoJs6 (requiere 3-Tally Sheet 1.0.0 o posterior y AutoJs6 6.8.1 o posterior): la lectura y escritura de hojas xlsx, xls, csv y tsv, la adición de filas, la conversión de formatos, la unión, la división y la eliminación de duplicados, el cifrado y el descifrado, la apertura de libros para editar celdas, estilos, celdas combinadas, formatos condicionales y validación de datos, la escritura en flujo de hojas grandes, la apertura del visor de hojas y los demás métodos, junto con sus formas Async, devuelven Promise que cancel() puede cancelar, y onProgress en las opciones recibe el progreso; sheet.eachRow llama a una función por cada bloque de filas o lee los bloques con for await, y las fechas se leen y escriben como Date; se requiere la nueva autorización xlsx.control, que cubre la lectura, la escritura de archivos y el visor
* `Función` Las hojas de host.xlsx tienen las propiedades dinámicas index, rows, cols y dimension de los scripts AutoJs6, y cada lectura devuelve una Promise del valor actual; las sesiones del visor de hojas tienen los mismos miembros de eventos que en los scripts AutoJs6 (emit, emitSticky, prependListener, listeners, setMaxListeners, etc.); en la escritura en flujo, las llamadas sin await también se ejecutan en el orden del script, y tras fallar un envío o cancelarse con cancel(), solo se vuelven a enviar las filas que el plugin aún no ha aceptado, sin escribir ninguna fila dos veces
* `Función` host.xlsx añade los métodos de los scripts AutoJs6 para rellenar plantillas (fill), convertir hojas en imágenes (renderImage, también en hojas abiertas), añadir, leer, modificar y eliminar los gráficos de una hoja (addChart, charts, updateChart, removeChart) y añadir gráficos durante la escritura en flujo (writer.addChart), junto con sus formas Async (requiere 3-Tally Sheet 1.1.0 o posterior; con 1.0.x se rechazan con UNSUPPORTED y un aviso para actualizar); sin ruta de salida, renderImage devuelve una imagen como las de host.images, que se libera con host.images.recycle; estos métodos también necesitan solo la autorización xlsx.control; con 3-Tally Sheet 1.1.0 también se pueden leer y escribir hojas de cálculo ods (salvo con la escritura en flujo)
* `Función` XlsxError de host.xlsx incluye las propiedades cause, sheet y ref cuando se conocen, como en los scripts AutoJs6; cuando renderImage se rechaza con LIMIT_EXCEEDED por superar los límites de una sola imagen, la propiedad maxScale indica la mayor escala (scale) que cabe
* `Función` Opción format del método host.xlsx.fill, para elegir el formato de salida (xlsx, xlsm, xls u ods), con prioridad sobre la extensión de la ruta de salida
* `Mejora` La obtención y el reciclaje de fotogramas del análisis de cámara no cuentan para el límite de 1024 llamadas al anfitrión por ejecución, por lo que los análisis largos no se interrumpen por ello
* `Mejora` Las llamadas que consultan el progreso y los resultados durante una grabación o un procesamiento no cuentan para el límite de 1024 llamadas al anfitrión por ejecución, por lo que las grabaciones o procesamientos largos no se interrumpen por ello
* `Mejora` Las declaraciones TypeScript de host.video / host.audio (generadas a partir de las del plugin Node.js) siguen las opciones de 3-Slate Studio punto por punto: las opciones y resultados de cada método y los campos de una línea de tiempo de compose tienen tipos exactos, que el editor puede sugerir y comprobar; las formas que el plugin no acepta (el formato webp de frames, height en frame / thumbnail, una cadena dither en toGif) desaparecen de las declaraciones, y flip acepta both; sin tamaño, host.video.record toma un tamaño predeterminado adecuado a los codificadores H.264 del dispositivo
* `Mejora` La declaración TypeScript de host.images.getScreenCaptureOptions incluye las propiedades shared y participants (requiere AutoJs6 6.8.1 o posterior), que indican si esta ejecución comparte su sesión de captura de pantalla con otros scripts, ejecuciones o páginas web y cuántos participantes tiene la sesión en ese momento
* `Mejora` Las declaraciones TypeScript de host.speech (generadas a partir de las del plugin de Node.js) incorporan las nuevas opciones y campos de 3-Macaw Speech 1.7.0 (requiere AutoJs6 6.8.1 o posterior): la opción timestamps del reconocimiento, de listen y del thenListen de wake con las palabras con tiempos (words) de los resultados, el autoYield de wake (ceder el micrófono mientras otra aplicación graba), el autoYield de host.speech.resident.set y los paused / autoYield que devuelve get, el código de error MICROPHONE_BUSY y los nombres de función speechTimestamps, speechPause y speechAutoYield; pausar y reanudar la activación solo se ofrece en los scripts de AutoJs6, host.speech no tiene esos miembros
* `Mejora` En las aplicaciones empaquetadas con AutoJs6 6.8.1 o posterior, host.gallery, host.camera, host.terminal, host.installer, host.plugins.tools y host.yolo no están disponibles (estos módulos solo se ofrecen en AutoJs6) y se comportan como en los scripts de AutoJs6: isAvailable devuelve false, terminal.state devuelve 'unavailable', installer.status devuelve {available: false, reason}, installer.authorizer.available y plugins.tools.list / providers devuelven un array vacío, y los demás métodos se rechazan con PACKAGED_APP_UNAVAILABLE, esté o no instalado el plugin correspondiente en el dispositivo
* `Mejora` En las aplicaciones empaquetadas con AutoJs6 6.8.1 o posterior, host.video / host.audio solo pueden grabar y host.files.batchRename solo conserva sus miembros de historial (el procesamiento y el cambio de nombre necesitan plugins que solo se usan en AutoJs6), y se comportan como en los scripts de AutoJs6: isAvailable de video / audio devuelve false y cancelAll devuelve 0, batchRename.isAvailable devuelve false, history devuelve un array vacío, deleteHistory devuelve false, clearHistory devuelve 0, undo se rechaza con UNDO_UNAVAILABLE, y los demás métodos se rechazan con PACKAGED_APP_UNAVAILABLE, esté o no instalado el plugin correspondiente en el dispositivo
* `Mejora` Se reescribieron las instrucciones del Centro de plugins en cinco partes: primeros pasos, funciones principales, uso en scripts, requisitos y preguntas frecuentes
* `Mejora` Los enlaces a la documentación de AutoJs6 en las instrucciones del Centro de plugins, el README y los comentarios de las declaraciones TypeScript (host-client.d.mts) apuntan ahora a GitHub Pages (supermonster003.github.io/AutoJs6-Documentation)

# v0.22.0

###### 2026/11/01

* `Función` Bun.file y node:fs pueden leer y escribir en el almacenamiento compartido (como /sdcard): el plugin declara "Acceso a todos los archivos", que debe habilitarse en los ajustes del sistema; si un script informa EACCES / EPERM en ese almacenamiento, AutoJs6 muestra un aviso que permite abrir esos ajustes, como máximo una vez por ejecución y sin cambiar el error
* `Función` Las funciones host util, species, s13n, cvt, fmt, jsox, pinyin y las funciones globales de datos coinciden con los scripts AutoJs6
* `Función` Los miembros host colors / Color, files, zip, mime, el registro de tiempos, storages y mediainfo coinciden con los scripts AutoJs6; funciones globales open, Color, axios, dayjs, pangu, cheerio e i18n
* `Función` Los módulos host app, shell, shizuku y ShellProcess coinciden con los scripts AutoJs6 y devuelven resultados como Promise
* `Función` Los miembros host autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build y las extensiones de notifications coinciden con los scripts AutoJs6; host.global.install() instala las funciones globales del sistema y R en globalThis
* `Función` Los miembros host device, sensors y media coinciden con los scripts AutoJs6
* `Función` Los miembros host ui, floaty, web, compose, terminal, toast y console coinciden con los scripts AutoJs6, con interfaces mostradas en AutoJs6; se requieren las nuevas autorizaciones terminal.control, floaty.control, floaty.raw y floaty.touch
* `Función` Los miembros host automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector y los oyentes de teclas/toques de events coinciden con los scripts AutoJs6; se requieren las nuevas autorizaciones accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control y yolo.control
* `Función` Los miembros host colors.theme, gallery (requiere 3-Maple Image), files.batchRename (requiere Batch Rename), speech.speaker, speech.diarize, speech.detectLanguage y speech.tag; se requieren las nuevas autorizaciones theme.control, gallery.control y batchrename.control, desactivadas de forma predeterminada; las aplicaciones empaquetadas con firma independiente no pueden llamar a 3-Maple Image ni Batch Rename
* `Función` Los objetos Flow ofrecen await() y sync(timeout), ambos devuelven Promise y se usan como await chain.sync(); superar timeout (milisegundos) rechaza con TIMEOUT mientras el flujo continúa, igual que en los scripts AutoJs6
* `Corrección` Un waitFor de una sesión terminal seguido inmediatamente de write podía perder una salida reflejada muy rápidamente y agotar el tiempo de espera
* `Corrección` Llamar a web.cancelFileChooser() inmediatamente después de chooseFiles() podía dejar abierto el selector de archivos
* `Corrección` Las rutas relativas de files.open, files.toFile y zip no se resolvían desde el directorio del script, impidiendo encontrar archivos junto a él
* `Corrección` shell.exec podía fallar ocasionalmente con ERR_STREAM_DESTROYED al ejecutar comandos que terminaban muy rápido
* `Corrección` WIDTH / HEIGHT y el escalado de setScreenMetrics no usaban las dimensiones completas de la pantalla
* `Mejora` El máximo de autorizaciones del anfitrión por solicitud aumenta de 64 a 128
* `Mejora` Los resultados ocr incluyen un objeto extras de solo lectura, y las declaraciones incluyen opciones de reconocimiento como useOpenCL y mergeLine
* `Mejora` Las declaraciones de host.speech.models.list incluyen updateAvailable y latestVersionCode para detectar nuevas versiones de los modelos instalados (requiere 3-Macaw Speech 1.4.0 o posterior)

# v0.21.0

###### 2026/10/22

* `Función` Control de tareas ai.agent, eventos y contexto/resultados de scripts registrados para Node.js, Bun y Workers, con autorización explícita para las aplicaciones empaquetadas

# v0.20.0

###### 2026/10/22

* `Función` Generación de texto con IA, transmisión, catálogo de modelos y sesiones persistentes para Node.js, Bun y Workers, con cancelación y consentimiento por aplicación en 3-Stone AI

# v0.19.0

###### 2026/10/21

* `Función` Flow within/scope para Node.js, Bun y Workers, con raíces de búsqueda heredadas, navegación por brújula, proyecciones tipadas y sobrecargas press/swipe/gesture/gestures

# v0.18.0

###### 2026/10/21

* `Función` Clics avanzados, desplazamiento, entrada, recopilación de listas y espera de eventos reales de Flow para Node.js, Bun y Workers, con suscripciones listas, validación de instantáneas y cancelación
* `Corrección` Las esperas de eventos de interfaz de Bun bloqueaban otras llamadas al anfitrión y agotaban el tiempo de verificación asíncrona de Flow

# v0.17.0

###### 2026/10/21

* `Función` Cadenas asíncronas flow y esperas de condición/estabilidad para Node.js, Bun y Workers, con cancelación de ramas, reintentos por paso e instantáneas de la interfaz del anfitrión

# v0.16.0

###### 2026/10/21

* `Función` Bun mail.control: Conexiones de correo, mensajes, adjuntos y vigilancia de buzones, con cancelación y limpieza de Workers
* `Corrección` Valores tts.control, speech.control y epub.control ausentes del tipo de capacidades de Bun

# v0.15.0

###### 2026/10/21

* `Función` Bun: Lectura de EPUB, exportación de recursos, búsqueda y sesiones del lector con eventos

# v0.14.0

###### 2026/10/20

* `Función` API speech de reconocimiento y gestión de modelos para Node.js, Bun y Workers con WAV/PCM, dictado y activación por voz, instalación/importación, síntesis y cancelación

# v0.13.0

###### 2026/10/20

* `Función` API de síntesis de voz para Node.js, Bun y Workers con consultas de motores y voces, lectura, silencio, archivos de audio y eventos de tareas

# v0.12.0

###### 2026/10/20

* `Función` Callbacks Java, subclases generadas y carga de JAR/DEX para Node.js, Bun y Workers, con resultados Promise, llamadas a la superclase y limpieza al terminar

# v0.11.0

###### 2026/10/20

* `Función` Interoperabilidad Java/Android para Node.js, Bun y Workers, con constructores y miembros públicos, matrices, valores long exactos, sobrecargas explícitas y referencias Context

# v0.10.0

###### 2026/10/19

* `Función` Objetos Android para Node.js, Bun y Workers, con Paint, ColorStateList, colores del tema y URI FileProvider
* `Función` API persistentes de calendario e IntentTask para Node.js y Bun, con tareas diarias, semanales, mensuales, anuales, únicas, de cuenta atrás y de difusión

# v0.9.0

###### 2026/10/19

* `Función` Control del dispositivo y diálogos para Bun y Workers de Node.js, con brillo, volumen y limpieza independiente de ventanas

# v0.8.0

###### 2026/10/19

* `Función` Eventos y notificaciones del anfitrión para Bun y Workers de Node.js, con limpieza independiente de suscripciones y notificaciones

# v0.7.0

###### 2026/10/19

* `Función` Shell del anfitrión con flujos, autorización Shizuku y limpieza de procesos para Bun, Node.js y Workers

# v0.6.0

###### 2026/10/19

* `Función` Muestras y suscripciones de sensores para Bun y Workers de Node.js, con cancelación y liberación automática de escuchas

# v0.5.0

###### 2026/10/19

* `Función` API database/sqlite del anfitrión para Bun y Workers de Node.js, con consultas parametrizadas, transacciones y persistencia

# v0.4.0

###### 2026/10/19

* `Función` API de archivos y almacenamiento persistente de Bun, con permisos independientes y almacenamiento compartido con Node.js

# v0.3.0

###### 2026/10/19

* `Función` API de accesibilidad, aplicaciones y portapapeles de Bun alineadas con Node.js, con permisos independientes y aplicaciones empaquetadas

# v0.2.14

###### 2026/10/18

* `Función` Adaptador para compartir pantalla WebView, captura de audio mediante servicio en primer plano y grabacion de camara nativa en segundo plano para Node.js/Bun y Node Worker

# v0.2.13

###### 2026/10/18

* `Función` Audio y video en directo con WebView getUserMedia/MediaRecorder, espera de Promise de pagina, solicitudes explicitas de permisos multimedia Android y ciclo de vida de Worker

# v0.2.12

###### 2026/10/18

* `Función` Bun: Captura de vídeo WebView y audio AAC/M4A en primer plano, con opciones multimedia, plazos configurables y limpieza de archivos temporales

# v0.2.11

###### 2026/10/18

* `Función` Bun: Captura WebView de fotos completas, selección de archivos y directorios, lectura de bytes y descargas blob/data hacia los destinos elegidos
* `Función` Configuración timeoutMs de proyectos Bun para fotos y archivos interactivos, incluidas las aplicaciones empaquetadas

# v0.2.10

###### 2026/10/18

* `Función` Bun: Descargas HTTP(S) de WebView, selección de archivos del sistema y callbacks asíncronos WebViewClient/WebChromeClient con reglas nativas de navegación y recursos

# v0.2.9

###### 2026/10/18

* `Función` Bun: Carga WebView y resultados JavaScript, paneles Drawer, navegación y menús Toolbar, páginas ViewPager y eventos nativos asíncronos

# v0.2.8

###### 2026/10/18

* `Función` Bun admiten formularios y diseños XML comunes, propiedades View asíncronas, asignaciones ordenadas, recuperación de errores

# v0.2.7

###### 2026/10/18

* `Función` Bun admiten identificadores View de cada ejecución, fábricas AndroidView asíncronas, contenedores XML Compose, aplicaciones empaquetadas
* `Función` Bun Runtime admite proyectos Bun firmados de forma independiente, con capacidades del host explícitas y un Runtime Kit compatible con Compose

# v0.2.6

###### 2026/10/18

* `Función` Cliente explícito de API del host con Pinyin/Pinyin4j, conversión de coordenadas en tiempo real y controles de consola, declaraciones TypeScript y permisos por capacidad (requiere un host AutoJs6 compatible)
* `Función` Conversiones OpenCC y API habituales de imagen mediante el cliente del host, con lectura de píxeles, codificación, transformaciones, búsquedas de color y liberación de imágenes por ejecución; el acceso a archivos del host requiere un permiso separado desactivado por defecto
* `Función` Bun ofrece captura de pantalla con permiso independiente, consentimiento de Android, limpieza al cancelar o expirar y nueva solicitud
* `Función` Bun screenRecorder genera MP4 H.264 con audio AAC opcional del micrófono, aplicaciones o mezcla y capturas durante la grabación, con permisos de audio independientes y limpieza al cancelar
* `Función` Bun images admite filtros avanzados, conversión de color, búsquedas multicolor, círculos, métricas de similitud y carga de URL
* `Función` Bun images admite extracción y coincidencia SIFT/ORB con coordenadas de escena, geometría ObjectFrame y handles Mat/características por ejecución
* `Función` Bun images admite cuantización PNG y compresión con métricas de calidad/memoria, resultados binarios y salida mediante descriptor de archivo
* `Función` Bun UI y Compose admiten diseños nativos, componentes de datos, estado reactivo y eventos, con permisos independientes y cierre automático
* `Corrección` El cliente de coordenadas interpretaba un primer argumento undefined explícito como una consulta de dimensiones sin argumentos o una coordenada cero
* `Mejora` Los iconos del centro de plugins usan los tamaños, posiciones, imágenes claras y oscuras y fondos circulares ajustados en Icon Studio, conservando fuentes y parámetros reproducibles
* `Mejora` Los iconos de información de la aplicación de Android comparten las imágenes y los fondos claros y oscuros de Icon Studio, conservando las imágenes transparentes del centro de plugins y las opciones del lanzador

# v0.2.5

###### 2026/09/20

* `Aviso` El plugin oficial sigue requiriendo Android 13 (API 33) o posterior
* `Corrección` Advertencias de lectura de SDK XML v4 con AGP 9.1 y comprobaciones de alineación nativa de APK activadas por error al ensamblar pruebas unitarias JVM, mediante los plugins de compilación compartidos 1.8.3
* `Mejora` Archiva la verificación de los activos APK/fuente publicados de v0.2.4 y la aceptación del APK final firmado en cuatro entornos sobre los bytes finales de la publicación: actualizaciones in situ desde la v0.2.3 publicada en Sony API 33 arm64 y Xiaomi API 35 universal, instalaciones limpias en Redmi API 33 arm64 y un AVD x86_64 API 33, cada una con 11/11 grupos antes y después de force-stop (el undécimo grupo es el puente de capacidades dinámicas con un broker en el mismo proceso); no hubo dispositivo de 16 KiB disponible y las cargas del runtime no cambian desde v0.2.2; la etiqueta publicada no se reescribe y la compatibilidad Android/16 KB no se amplía

# v0.2.4

###### 2026/09/16

* `Función` M7 segunda parte: el puente de capacidades para llamadas dinámicas en tiempo de ejecución y las dos primeras capacidades dinámicas `ui.toast` / `device.info`. Cuando el host incluye `hostCapabilityBridgeVersion = 1`, `hostCapabilityBroker` (un IBinder) y `hostCapabilities` (los ID de capacidad concedidos) en la solicitud runScript, el plugin abre un socket unix por ejecución en su directorio de caché privado (variable de entorno `AUTOJS6_HOST_BRIDGE_SOCKET`); los scripts envían `GET /v1/info` y `POST /v1/<ID de capacidad>` mediante `fetch(url, { unix })` (solicitudes JSON de hasta 64 KiB, resultados de hasta 256 KiB, máximo 1024 llamadas por ejecución, 4 en curso, 10 s por llamada) y el plugin las retransmite por el AIDL oneway `IBunHostCapabilityBroker`, aceptando solo las respuestas del UID del host para esta ejecución. Los códigos de error del puente (INVALID_REQUEST 400, NOT_GRANTED 403, UNKNOWN_CAPABILITY 404, PAYLOAD_TOO_LARGE 413, TOO_MANY_REQUESTS/QUOTA_EXCEEDED 429, HOST_UNAVAILABLE 503, TIMEOUT 504, INTERNAL 500) solo aparecen en las respuestas JSON; los códigos de error terminales de runScript no cambian y el Bundle terminal añade `hostBridgeDelivered` y `hostCalls`; el socket y toda llamada pendiente se cierran al terminar la ejecución. Clave de capacidad `SUPPORTS_HOST_CAPABILITY_BRIDGE`, AAR del contrato compartido ahora de 22437 bytes; los hosts que no ofrecen el puente no notan ningún cambio
* `Mejora` Autorización de red local de Android 17 integrada en la activación y los ajustes del plugin, sin página de permisos en el lanzador; sin permiso, el plugin permanece desactivado y se omite el inicio automático sin avisos
* `Mejora` Archivar la verificación de APK y fuentes publicados con v0.2.3 y la aceptación de los APK finales firmados en cinco entornos sobre los bytes finales publicados: actualización sobre la v0.2.2 publicada en Sony API 33 arm64 y Xiaomi API 35 universal, instalación limpia en Redmi API 33 arm64, un AVD x86_64 API 33 y un Samsung SM-A566B API 36 arm64 nativo con páginas de 16 KiB, cada uno con 10/10 grupos antes y después de force-stop (el décimo grupo es la instantánea de información del host); la etiqueta publicada no se reescribe y la compatibilidad Android/16 KB no se amplía
* `Mejora` Compatibilidad con Android 17 (SDK 37), controles de permiso de red local propios del plugin y ayuda para recuperar el acceso

# v0.2.3

###### 2026/09/16

* `Función` Primera capacidad del host de M7: una instantánea de solo lectura con información del host. Cuando el host envía `hostInfoVersion = 1` y `hostInfo` (nombre del paquete, versionDate y languageTag opcionales) en la solicitud runScript, el plugin comprueba que el paquete pertenece al UID del llamador de Binder, resuelve por sí mismo la versión del host mediante PackageManager, escribe los datos del host, del plugin y de la ejecución como un JSON de como máximo 16 KiB en `autojs6/host-info.json` dentro del directorio de la ejecución (fuera de `project`, se elimina con la ejecución) y se lo indica al script mediante la variable de entorno `AUTOJS6_HOST_INFO_FILE`; el Bundle terminal añade `hostInfoDelivered`. Capacidad `SUPPORTS_HOST_INFO`; el prefijo de entorno `AUTOJS6_` queda reservado para el plugin (una solicitud del host que lo use se rechaza con INVALID_REQUEST) y un paquete suplantado o una versión desconocida se rechazan antes de arrancar Bun. El AAR del contrato compartido pasa a 14073 bytes; los hosts que no ofrecen la instantánea se comportan exactamente igual que antes
* `Mejora` Archivar la verificación de APK y fuentes publicados con v0.2.2 y la aceptación de los APK finales firmados en cuatro entornos: actualización sobre la v0.2.0 publicada en Sony API 33 arm64 y Xiaomi API 35 universal, instalación limpia en Redmi API 33 arm64 y en un AVD x86_64 API 33, cada uno con 9/9 grupos antes y después de force-stop; sin reescribir la etiqueta publicada ni ampliar la compatibilidad con Android o páginas de 16 KB
* `Mejora` Verificar el viaje de ida y vuelta real de un proyecto entre el host y el plugin con un AutoJs6 compilado localmente desde su master (7c31269cc) y el plugin v0.2.2 x86_64 publicado en un AVD API 33: un proyecto con project.json con importaciones relativas y JSON, un proyecto TypeScript con package.json y un archivo suelto de control que sigue fallando de forma cerrada; la publicación del propio host sigue pendiente
* `Mejora` Complementar la evidencia de la versión v0.2.2 con la aceptación del APK final firmado en hardware arm64 nativo de 16 KiB: el APK arm64-v8a publicado se instaló desde cero en Samsung SM-A566B (API 36, Remote Test Lab), superó 9/9 grupos antes y después de force-stop con los bytes instalados vinculados al recurso de la versión, y se desinstaló después; el registro ahora cubre cinco entornos
* `Mejora` Repetir el viaje de ida y vuelta real de un proyecto entre el host y el plugin en dos dispositivos ARM64 nativos con el mismo host AutoJs6 compilado localmente (master 7c31269cc) y el plugin v0.2.2 arm64-v8a publicado: Samsung SM-A566B (API 36, páginas de 16 KiB) y Redmi 22120RN86C (API 33) ejecutaron cada uno el proyecto project.json dos veces, el proyecto TypeScript package.json una vez y el archivo suelto de control, todos con el resultado esperado; la publicación del host sigue siendo decisión del usuario
* `Mejora` Ejecutar la suite de instrumentation con las dos pruebas nuevas (la instantánea se entrega y verifica solo cuando se ofrece, los globals del host fallan con ReferenceError) en Redmi 22120RN86C (API 33) y Samsung SM-A566B (API 36, páginas de 16 KiB), OK (17 tests) en cada uno, y completar en ambos dispositivos un viaje de ida y vuelta de la instantánea entre host y plugin con un host AutoJs6 compilado localmente (master d9b4033bd más attachHostInfo) y el plugin release 0.2.3 local: los lanzamientos de archivo único y de proyecto project.json leen los datos verificados de host/plugin/ejecución, el script no ve ninguna instantánea tras revocar la autorización del host y vuelve a recibirla al restaurarla, y el host se restauró al APK original del usuario; registrado en docs/compatibility/2026-09-16-m7-host-info-snapshot

# v0.2.2

###### 2026/09/15

* `Función` Añade la ejecución de proyectos multiarchivo mediante archivos de espacio de trabajo (M6): el contrato compartido incorpora las claves de solicitud workspaceArchiveVersion, workspaceEntryPoint, workspaceMaxEntries y workspaceMaxBytes más la capacidad SUPPORTS_WORKSPACE_ARCHIVE, y runScript expande atómicamente una instantánea ZIP acotada en el espacio de trabajo privado de cada ejecución antes de ejecutar el archivo de entrada con el proyecto como directorio de trabajo. Reglas: solo rutas relativas, rechazo de rutas de escape, absolutas, con barra invertida, dos puntos o caracteres de control, detección de duplicados sin distinguir mayúsculas ni forma Unicode, comprobación de conflictos archivo/directorio, como máximo 16384 entradas, 64 MiB descomprimidos y 16 MiB por archivo, validación del punto de entrada y limpieza al cancelar; solo se crean archivos regulares y directorios, y los hosts sin la clave conservan la ruta de fuente única sin cambios. Requiere un host que empaquete el directorio del proyecto; el cambio del motor de AutoJs6 está preparado en paralelo y aún no publicado
* `Corrección` Lee los miembros del archivo de código fuente del proyecto mediante un nombre de archivo relativo para que la comprobación exacta del código del supervisor en el verificador de Release también funcione con GNU tar en Windows; la CI y los recursos publicados no cambian
* `Corrección` Corregir la fuga de descriptores durante la recarga experimental con watch cuando falla close_range: marcar los FD reales con CLOEXEC antes de exec mediante la alternativa acotada existente y detenerse si la preparación queda incompleta. Mantener stdio, IPC explícito y el ciclo de señales. Los controles GCC/Clang con fuentes completas cubren exec real, FD altos, límites duros reducidos y errores inyectados; registrar por separado las nuevas compilaciones nativas y las suites Android sin cambios. Preservar los fallos históricos, los binarios oficiales y los límites de distribución
* `Corrección` Corregir la verificación de candidatos JSC experimentales históricos tras actualizar las fuentes de Bun: vincular el archivo completo e inmutable de compilación y mantener las comprobaciones estrictas de entradas actuales para las nuevas compilaciones
* `Corrección` Corregida la entrega prematura de señales pendientes bloqueadas durante las esperas epoll experimentales de Android: conservar la máscara del llamador y mantener la exclusión existente de epoll_pwait2. Las regresiones GCC/Clang compilan la función completa original y corregida; las nuevas compilaciones nativas y las mismas pruebas de dispositivos se registran por separado, conservando los fallos de los once parches y los límites del soporte oficial. Las suites sin cambios pasan dos veces en cinco entornos nativos de 4 KiB: 330/330 sondas y 80/80 pruebas Binder. Dos fallos de inicio de ART en API 28 se archivan por separado; el tercer intento con los mismos APK supera ambas rondas. La validación Samsung ARM64 del nuevo código está completa para estas suites fijas; el rebase de JSC se registra por separado
* `Corrección` Resultado histórico de once parches: Corregida la entrega anticipada de SIGSYS pendiente en spawn experimental de Android: el padre conserva la máscara del llamador, solo el hijo permite el manejo durante su preparación y se usa la ruta existente de incorporación al cgroup cuando SIGSYS está bloqueado. Las regresiones GCC/Clang cubren la función de producción completa y los fallos de control del código anterior; las pruebas del nuevo código se registran por separado de la aceptación histórica y del soporte oficial. La prueba posterior en dispositivos conserva la señal al volver de spawn, pero aún la entrega durante la espera asíncrona; la lectura independiente de registros y máscaras de epoll identifica el siguiente bloqueo, y la validación completa de 33 pruebas sigue fallando
* `Corrección` Permitir un nuevo intento bajo demanda tras 30 segundos cuando falla temporalmente la comprobación de disponibilidad, compartir las comprobaciones concurrentes y limitar cada flujo de salida a 4 KiB. Añadir diagnósticos de API, ABI, fase, identidad del runtime, salida y reintento conservando los resúmenes traducidos; identificar las señales inferidas sin cambiar los binarios nativos ni los límites de soporte
* `Corrección` Corrige el sondeo pidfd experimental de Android cuando el primer spawn asíncrono comienza con SIGSYS bloqueado, conservando la máscara del llamador y las señales pendientes mediante la alternativa waiter existente. El runtime de diez parches supera las 31 sondas sin cambios (310/310) y los ocho tests Binder completos (80/80) en cinco entornos nativos de 4 KiB. La evidencia de compilación recuperada declara los códigos de salida originales perdidos y archiva por separado el primer fallo de inicio ART. Rebase JSC y Release siguen pendientes para los nuevos binarios; los oficiales no cambian
* `Corrección` Corregir el aborto de inicio experimental de JavaScriptCore en x86_64 nativo de 16 KiB reconstruyendo WebKit fijado con configuración explícita de páginas grandes, JIT y asignadores y reenlazando Bun: dos rondas Binder pasan en AVD de 4 KiB y 16 KiB (32/32). Los binarios oficiales y su límite de 4 KiB no cambian; la aceptación Release es independiente
* `Mejora` Añadir cuatro modos TLS/IPv6 fijos sin conexión mediante el servicio Binder de producción: TLS 1.2/1.3, rechazo de certificado y nombre de host, HTTPS verificado e IPv6 TCP/UDP/HTTP. Vincular certificados públicos de prueba, fuentes exactas, APK y UID de ambos paquetes; conservar recuentos existentes y límites de publicación
* `Mejora` Añadir cuatro modos API fijos sin conexión mediante el servicio Binder de producción: archivos y vigilancia de directorios, DNS local por instancia, TCP binario con cierre parcial y HTTP con redirección/lectura de flujo/cancelación. Vincular fuentes exactas, APK y UID de ambos paquetes; conservar fallos, recuentos de las suites originales y límites de publicación
* `Mejora` Añadir un diagnóstico separado que conserva el orden original de siete modos de carga, la parada anticipada DFG y las aserciones. Registrar datos limitados por perfil antes de relanzar los errores y verificar las fuentes exactas y los UID de ambos paquetes, sin cambiar resultados históricos ni recuentos de compatibilidad
* `Mejora` Agregar un diagnóstico independiente y acotado de pilas completas y llamadores integrados con controles fijos del mapa PC. Conservar la carga intensiva y el umbral originales, verificar las opciones finales del profiler, guardar la primera pila completa por clase y las omisiones por límites de bytes, y comprobar por separado los llamadores y las decisiones del compilador sin ampliar la aceptación de compatibilidad
* `Mejora` Añadir una comparación acotada del mapeo de PC para el muestreo JSC: reutilizar la carga exacta de cuatro fases, verificar opciones finales y conservar decisiones de inlining, niveles reales de ejecución y salida 1. Invertir el orden en la segunda ronda sin cambiar pruebas originales, límites, binarios ni soporte
* `Mejora` Añadir diagnósticos JSC de cuatro fases para reinicio y borrado de datos, con un control explícito sin ejecución de la función objetivo y salida 1. Conservar testigos, marcas de tiempo y pruebas UID originales sin cambiar las pruebas anteriores ni afirmar que se reprodujo el fallo histórico
* `Mejora` Añadir un diagnóstico DFG independiente y acotado con tiempos por captura, llamadas, distribución de marcos y contadores de optimización. Conservar las salidas por muestras insuficientes y las pruebas exactas de código, APK y UID sin cambiar la prueba de presión original, los límites, el runtime ni los recuentos de compatibilidad
* `Mejora` Añadir una guía para liberar espacio de cachés de compilación y emuladores retirados, conservando la procedencia del runtime, los artefactos de prueba y los registros de fallos
* `Mejora` Bloqueo independiente del candidato JSC de páginas grandes con trece parches: dos compilaciones limpias nuevas de Bun conservan la salida real 0, binarios completos idénticos y 21 entradas sin cambios. Se reutilizan las bibliotecas JSC independientes e ICU; los nuevos APK y las regresiones Binder/siete modos de carga se vinculan por separado, sin transferir validaciones históricas ni ampliar el alcance de publicación
* `Mejora` Se añaden capturas SIGABRT acotadas de solo lectura a los diagnósticos watch/reload fijos, conservando señales y límites. Dieciséis observaciones con/sin rastreo en ARM64 nativo API 28/31 completan 32 recargas y capturan 24 SIGSYS ordinarias; paquetes y UID limpiados. El aborto original de API 28 no se reprodujo y sigue sin causa resuelta, sin añadir validaciones de compatibilidad
* `Mejora` Añadir una regresión fija de watch/reload en modos native/TRAP sin cambiar el runtime de doce parches ni las 33 pruebas originales. Cuatro dispositivos ARM 64 con páginas 4 KiB superan 264/264 pruebas originales, pero fallan 14/16 modos nuevos, con 28 fugas de descriptores en 32 recargas. El control nativo Sony 5.15 pasa y el TRAP forzado falla. Conservar tres lotes APK vinculados al código y las correcciones iniciales del validador, verificar la limpieza de paquetes y UID, y mantener pendientes la reparación nativa, la compatibilidad ampliada y Release
* `Mejora` Completar la regresión Samsung API 32 de doce parches en SM-F936U / ARM64 nativo / 4 KiB: las sondas originales pasan 66/66 y toda la suite Binder 16/16 en dos rondas. Se reutilizan los tres APK de la tanda API 36; pasan 40 puntos de control de señales pendientes y 12 observaciones de procesos hijos. Se eliminan los paquetes, se verifican tres UID sin procesos y se cierra el servidor ADB privado sin operar AVD. Ambas validaciones Samsung de estas suites fijas están completas; siete entornos de base suman 462/462 sondas y 112/112 Binder. La cobertura ampliada, la carga y Release siguen pendientes
* `Mejora` Validar el runtime de doce parches sin cambios en Samsung SM-A566B / API 36 / ARM64 nativo / páginas de hardware de 16 KiB: dos rondas superan las 33 sondas (66/66) y toda la suite Binder (16/16). Cuatro modos de señal pendiente conservan 40 puntos de control y 12 observaciones de procesos hijos antes de una entrega por llamador. Se reutilizan los mismos APK sin recompilar código nativo, se comprueban los tres UID tras desinstalar y se cierra el servidor ADB privado sin operar AVD. Seis entornos de base suman 396/396 sondas y 96/96 Binder; ARM64 API 32, la cobertura ampliada y Release siguen pendientes
* `Mejora` Verificar el candidato JSC de páginas grandes con doce parches en x86_64 nativo y API 36 con páginas de usuario de 4 KiB y 16 KiB: Binder sin cambios supera 32/32 pruebas y los modos fijos de carga 28/28 con un par de APK vinculado a 83 entradas. Conservar por separado la terminación inicial del servicio por falta de memoria; el reintento completo con los mismos APK pasa sin cambiar ajustes ni límites. Comprobar ambos UID tras la limpieza y separar la emulación x86, la base Samsung y los requisitos de publicación
* `Mejora` Vincular un candidato JSC de páginas grandes con doce parches a dos compilaciones nuevas e idénticas de Bun, con códigos de salida reales y 21 entradas de compilación sin cambios. Reutilizar las bibliotecas JSC independientes originales e ICU, conservar los candidatos históricos y dirigir Binder aislado al nuevo bloqueo de origen. La prueba de presión, su validador y sus límites no cambian; la aceptación en dispositivos y de Release sigue siendo independiente
* `Mejora` Añadir pruebas fijas de spawn con SIGSYS pendiente y trazado independiente. Los dos modos nuevos fallan dos veces en ARM64 nativo con API 28/31, mientras pasan los 31 casos originales; ocho trazas confirman la entrega anticipada de SI_TKILL. Archivar fallos, vínculos de fuentes/APK y limpieza sin cambiar los binarios nativos ni ampliar la compatibilidad declarada
* `Mejora` Localizar los resúmenes de errores en los diez idiomas, conservar los códigos estables y los detalles técnicos acotados, y generar ayuda de activación, requisitos de Android, tiempo de espera y límite de salida desde los mismos recursos Android. Traducir los rechazos de tamaño de página almacenados según el idioma actual y preservar caracteres Unicode completos al truncar diagnósticos
* `Mejora` Añadir una matriz generada de evidencias de compatibilidad con un índice completo de fuentes, hashes de archivos y comprobaciones de cambios en CI; conservar los resultados por runtime, dispositivo y conjunto, incluidos fallos y diagnósticos preliminares, sin nuevas validaciones de dispositivos ni ampliar el soporte oficial
* `Mejora` Verificar el nuevo candidato x86 de páginas grandes con diez parches en API 36, con páginas de usuario de 4 KiB y 16 KiB: Binder sin cambios pasa 32/32 y los modos de presión fijos 28/28 con el mismo par de APK vinculado a 77 entradas. Archivar bytes, resultados y limpieza por separado del historial; el ABI x86 de 16 KiB sigue emulado sobre páginas de núcleo de 4 KiB, sin aceptación de Release ni de rendimiento
* `Mejora` Vincular un candidato JSC de páginas grandes con diez parches por separado, exigiendo dos compilaciones limpias de Bun idénticas, códigos de salida reales conservados e inputs JSC reutilizados exactos. Las herramientas Binder aisladas usan el nuevo bloqueo vinculado al código; se conservan los binarios históricos y oficiales, y la validación de dispositivos y Release sigue separada
* `Mejora` Añadir una guía de diagnóstico en chino con un script mínimo, comprobaciones por síntoma, causa y acción, y pautas acotadas para informar de fallos; enlazarla desde los diez idiomas del README sin cambiar las capacidades del runtime
* `Mejora` Completa la regresión Samsung del runtime de diez parches sin cambios: ARM64 nativo API 32 / 4 KiB y API 36 / 16 KiB superan cada uno dos rondas de 31 sondas (62/62) y dos rondas completas de ocho tests Binder (16/16), con APK idénticos en ambos dispositivos. Siete entornos nativos suman 434/434 sondas y 112/112 Binder. Vincula las pruebas de fuente, APK y limpieza sin recompilar código nativo ni operar AVD; el rebase JSC, la matriz ampliada y Release siguen pendientes
* `Mejora` Añadir un observador SIGSYS independiente de prueba: cuatro fallos en ARM64 nativo con API 28 identifican directamente pidfd_open, con fallos equivalentes sin seguimiento y controles correctos en API 31. Vincular evidencia original, conservar el fallo inicial de la herramienta y verificar reenvío de señales, rechazo de alteraciones y limpieza; el diagnóstico no valida un nuevo runtime, Binder ni Release
* `Mejora` Añadir dos pruebas fijas de spawn asíncrono con SIGSYS bloqueada sin cambiar las 29 definiciones originales ni los bytes nativos: cuatro entornos nativos de 4 KiB superan 248/248, pero Sony API 28 falla dos veces en ambos modos nuevos con salida 159 (58/62 en total). Conservar los cuatro fallos en un archivo estricto separado y mantener pendiente la validación de compatibilidad; limpiar paquetes, procesos UID y el AVD de esta sesión, sin nueva aceptación de Binder, 16 KiB ni Release
* `Mejora` Completar la cobertura ARM64 nativa de 16 KiB de los cuatro modos de límite duro de FD en Samsung SM-A566B / API 36: el mismo APK y las 29 pruebas sin cambios pasan dos rondas (58/58), incluidos ocho casos con close_range nativo y alternativa tras TRAP forzado. Verificar cero procesos UID tras desinstalar sin operar AVD; siete entornos suman 406/406. Sin recompilar binarios nativos, repetir Binder ni aceptar Release
* `Mejora` Validar Samsung Galaxy Z Fold4 SM-F936U con API 32 / Android 12L real, ARM64 nativo y páginas de 4 KiB: dos rondas superan la suite Binder existente (16/16) y las 29 pruebas de aplicación sin cambios (58/58), incluidos los ocho casos de límite estricto. Vincular APK, fuentes y evidencias originales, eliminar los tres paquetes de prueba y verificar cero procesos UID sin operar ningún AVD. Los binarios no cambian; siguen pendientes los nuevos casos con ARM64 nativo de 16 KiB, la matriz ampliada y la aceptación Release
* `Mejora` Se agregan cuatro sondas Android de límite duro de FD sin cambiar las 25 definiciones ni los bytes del runtime: dos rondas de 29/29 en cinco entornos nativos de 4 KiB (290/290), con 40 casos de límite duro. Se verifica CLOEXEC al iniciar y ambas API spawn tras reducir los límites blando/duro a 128, conservando los de la aplicación y supervisor. Evidencia original vinculada, paquetes de prueba desinstalados y AVD de esta sesión cerrado; siguen pendientes FD 70000, los nuevos casos nativos de 16 KiB y la validación Release
* `Mejora` Añadir una validación de carga JSC acotada e independiente en API 36 x86_64: siete modos sin conexión pasan dos veces con páginas de usuario de 4 KiB y 16 KiB emuladas (28/28), con muestras reales de LLInt/Baseline/DFG/FTL, GC, Wasm y 64 salidas normales de workers. Los mismos APK también pasan la suite Binder sin cambios (32/32). Registrar por separado los mapeos de kernel de 4 KiB, conservar los resultados preliminares y limpiar los dispositivos propios; los binarios nativos, el soporte estable y las puertas de Release no cambian
* `Mejora` Completar la validación nativa x86_64 / 4 KiB en API 29 y 32: dos rondas por entorno agregan 32/32 pruebas Binder y 100/100 sondas de aplicación sin cambios, completando la cobertura Binder x86 de API 28-32. Archivar con verificación estricta de informes originales, fuentes y limpieza; conservar la evidencia histórica, mantener pendientes ARM64 API 32 y Release, y cerrar solo los dos AVD iniciados para esta ejecución
* `Mejora` Agregar un plugin de prueba opcional con paquete independiente que reutiliza el servicio de producción y los ocho tests Binder completos con Bun de nueve parches: dos rondas pasan en nueve entornos nativos (144/144), incluido ARM64 de 16 KiB; conservar vínculos APK/fuentes y pruebas de limpieza sin ampliar el soporte estable
* `Mejora` Agregar una prueba CLI fija sin red para lchmod/fchmodat2 interno sin cambiar los binarios ni las 24 pruebas originales: las 25 pasan dos veces en seis entornos nativos (300/300), incluido ARM64 de 16 KiB. Verificar permisos, enlaces repetidos, no-follow, EIO ignorado y alcance con SIGSYS y limpieza acotada de hilos; conservar los fallos iniciales del arnés, eliminar los paquetes de prueba y cerrar el AVD iniciado. Siguen pendientes Binder experimental completo y Release
* `Mejora` Validar Bun experimental de nueve parches en Samsung ARM64 nativo / API 36 / 16 KiB con el mismo APK y las 24 pruebas sin cambios: 48/48 en dos rondas, 48 comprobaciones de rutas correctas y 12 solicitudes de escape rechazan el centinela; desinstalar el paquete de prueba sin procesos UID restantes ni iniciar o apagar AVD. Siguen pendientes Binder experimental completo, Release y x86_64 16 KiB
* `Mejora` Verificación de compilación de la alineación de páginas de 16 KB en bibliotecas nativas de 64 bits, con controles del contrato manifest e informes JSON
* `Dependencia` Alinear el plugin en línea platform-versions con la versión 1.8.0 fijada por el repositorio, sin cambiar native-alignment
* `Dependencia` Eleva compileSdk a 37 para que el plugin pueda consumir el AAR compartido bun-runtime-api de la build 5280 del host AutoJs6, cuyos metadatos exigen el SDK de compilación 37; minSdk 33 y targetSdk 36 no cambian

# v0.2.1

###### 2026/09/10

* `Aviso` Versión de desarrollo aún no publicada; el plugin oficial sigue requiriendo Android 13 (API 33) o posterior
* `Corrección` Conservar el servicio experimental de directorios estáticos sin openat2 mediante una alternativa MIT fijada y relativa a descriptores: fijar componentes, resolver enlaces dentro de la raíz, rechazar enlaces externos y mágicos, y limitar el recorrido, los errores y la propiedad de FD; sin cambiar Bun.file/node:fs, el motor oficial ni el mínimo Android 13
* `Corrección` Corregir la alternativa Linux spawn FD del runtime experimental con un parche MIT fijado: enumerar los descriptores reales mediante syscall directas y un búfer fijo en la pila, cubrir FD por encima de límites blandos/duros reducidos y del antiguo techo 65536, y fallar antes de exec si el aislamiento es incompleto; añadir regresiones de vfork/exec, errores, símbolos y controles con la implementación anterior sin cambiar Bun oficial ni el mínimo Android 13
* `Corrección` Corregir el fallback CLOEXEC de inicio de Bun experimental con un parche MIT fijado: enumerar descriptores abiertos sin imponer un límite a los números de fd, conservar los fd 0-3 y salir si el marcado no se completa; añadir pruebas nativas de errores y límites y separar la verificación de entradas de la aceptación del runtime, sin cambiar el runtime oficial ni el mínimo Android 13
* `Corrección` Corregir la limpieza por tiempo agotado, cancelación y límite de salida del complemento oficial con un supervisor fijado de solo lectura: escalar SIGTERM ignorado a SIGKILL, esperar la salida del proceso Bun directo y conservar la salida pendiente; Bun 1.4.0 y el mínimo Android 13 no cambian
* `Corrección` Corregir la terminación de la sonda aislada de Bun modificado compilando el contenedor compartido SupervisedProcess e incluyendo el supervisor fijado; vincular fuentes, herramientas y supervisor en recibos de esquema 2 y mantener abiertos los lectores de salida hasta la terminación
* `Mejora` Validar la alternativa de directorios con dos compilaciones limpias idénticas por ABI y las mismas 24 pruebas dos veces en cinco entornos nativos de 4 KiB (240/240): las 60 aserciones de escape antes fallidas rechazan el centinela y el servicio normal funciona. Pasan GCC/Clang y GCC ASan/UBSan; se limpian paquetes y AVD. Conservar fallos previos; quedan ARM64 nativo de 16 KiB, Binder completo y publicación
* `Mejora` Referencia anterior de fallo (a260ef308): Añadir una prueba número 24 de confinamiento de directorios con openat2 sin cambiar el runtime experimental: cinco entornos nativos de 4 KiB obtienen 23/24 dos veces. Pasan las 230 observaciones originales, pero 10 fallos nuevos registran 60 lecturas de un centinela sintético fuera de la raíz configurada mediante enlaces relativos, absolutos y mágicos. Archivar la validación fallida sin relajar aserciones; no hay cierres inesperados, bloqueos ni procesos residuales del UID de prueba, y se cierra el AVD iniciado. La corrección nativa sigue pendiente
* `Mejora` Corregir la auditoría de fchmodat2: sys::lchmod interno usa SYS_FCHMODAT2 en mayúsculas, mientras que ambas exportaciones públicas lchmod de node:fs en Android están ausentes en las 10 rondas. No se ejecutó la alternativa interna de enlaces de ejecutables de paquetes ni se instalaron dependencias; conservar el informe histórico y mantener bloqueada la distribución
* `Mejora` Ampliar a 23 pruebas la suite de syscalls del runtime experimental sin cambiar sus bytes: cinco entornos nativos de 4 KiB pasan dos rondas (230/230), con 60 observaciones TRAP a ENOSYS y 16 alternativas de copia/espera controladas mediante EIO; excluir explícitamente cuatro casos de API 28 limitados por el kernel o la política como prueba de acceso a la rama, preservar las aserciones y evidencias anteriores, y limpiar los paquetes de prueba y el AVD iniciado. Siguen pendientes las matrices completas de syscalls/Binder y las nuevas pruebas nativas de 16 KiB
* `Mejora` Validar la corrección de spawn en seis entornos nativos: las mismas 20 pruebas pasan dos veces en arm64 API 28/31/33/35 y x86_64 API 33 (4 KiB), además de Samsung arm64 API 36 (16 KiB), con un total de 240/240; ambos ABI se reproducen en dos compilaciones limpias, pasan los 36 casos de terminación forzada y se limpian los paquetes de prueba y el AVD iniciado. Se conservan los fallos anteriores; siguen pendientes la validación completa de Binder experimental y la publicación
* `Mejora` Validar ejecución ARM64 nativa con 16 KiB en Samsung Remote Test Lab SM-A566B (API 36): el APK de desarrollo v0.2.1 solo arm64 con Bun oficial y el supervisor fijado pasa las 8 pruebas de Binder dos veces, con reinicio del proceso, hashes instalados y 10 casos de terminación forzada; archivar vínculos exactos de fuente/APK/registros y desinstalar las pruebas, manteniendo separadas las puertas de Release y x86_64
* `Mejora` Fallos de referencia anteriores (c240d6c68): Registrar el runtime experimental sin cambios en el mismo dispositivo ARM64 nativo de 16 KiB con 19/20 dos veces: pasan close_range nativo, marcado al inicio y ciclo de vida, pero persiste la fuga conocida de spawn con TRAP forzado y RLIMIT_NOFILE reducido; conservar ambos fallos sin afirmar aceptación completa de Binder experimental ni del runtime
* `Mejora` Fallos de referencia anteriores (c240d6c68): Ampliar la suite experimental a 20 pruebas con controles de RLIMIT_NOFILE reducido: cuatro dispositivos arm64 nativos (API 28/31/33/35) obtienen 18/20 dos veces y un AVD x86_64 nativo con API 33 obtiene 19/20 dos veces, todos con páginas de 4 KiB. Las 180 observaciones originales siguen pasando; 18 fallos nuevos muestran que ambas API de spawn heredan fd 256 al reducir el límite flexible a 128. Archivar los fallos, la restauración de límites y la limpieza sin cambiar el runtime ni dar el defecto por corregido
* `Mejora` Documentar opciones de prueba ARM64 con páginas de 16 KiB para Windows x64: VMware y WSL por sí solos no proporcionan Android ARM64 nativo; distinguir la emulación de sistema completo y proponer dispositivos Samsung remotos de 16 KiB mediante RDB/ADB, sujetos a disponibilidad y permisos reales, sin afirmar una nueva validación de dispositivos
* `Mejora` Resultado previo de 18 pruebas: Añadir cinco pruebas FD/SIGSYS y validar la corrección de inicio: cuatro dispositivos arm64 nativos (API 28/31/33/35) y un AVD x86_64 nativo con API 33 pasan 18/18 dos veces, 180/180 en total; ambos ABI se reproducen idénticamente en dos compilaciones limpias. Conservar los informes previos de fallo 17/18, sin cambiar el runtime oficial ni el mínimo Android 13; Binder experimental completo y la ejecución nativa con páginas de 16 KB siguen pendientes
* `Mejora` Vincular el código del supervisor, las instrucciones con NDK fijo y sus hashes por ABI en el esquema 2 de corresponding-source, verificando los archivos exactos del paquete fuente sin modificar los recursos de v0.2.0
* `Mejora` Añadir herramientas para compilar un APK aislado solo de prueba y ejecutarlo en un dispositivo explícito con Bun modificado reproducible, verificaciones exactas de fuentes/APK/runtime, firma temporal y reportes acotados legibles por máquina
* `Mejora` Superar las 13 pruebas de proceso de aplicación dos veces en dispositivos arm64 nativos con API 28, 31, 33 y 35: 24 casos que ignoran SIGTERM por tiempo agotado, límite de salida o cancelación tras estar listos confirman la salida del hijo y del supervisor y la limpieza del directorio; conservar el informe original 10/12 sin afirmar compatibilidad Binder experimental completa ni ampliar el soporte Android
* `Mejora` Archivar la verificación de APK y fuentes publicados con v0.2.0 y la aceptación de paquetes firmados en dispositivos, sin reescribir la etiqueta publicada ni ampliar la compatibilidad con Android o páginas de 16 KB
* `Dependencia` Actualizar el plugin de compilación en línea autojs6-platform-versions de 1.7.3 a 1.7.4 y sincronizar el requisito de versión del repositorio

# v0.2.0

###### 2026/09/08

* `Aviso` Esta versión reduce el requisito mínimo de sistema de Android 14 a Android 13 (API 33); Android 9 a 12L (API 28 a 32) sigue sin soporte hasta que un runtime de Bun parcheado supere la validación de portabilidad
* `Corrección` Reforzar la verificación de los recursos de Release: comprobar el tamaño y SHA-256 del archivo de WebKit frente al registro fijado y admitir los distintos formatos de salida de apksigner
* `Corrección` Identificar el ABI del runtime instalado mediante el SHA-256 del payload fijado, en vez del orden de iteración de la tabla ABI, y hacer que el precalentamiento ejecute una prueba mínima de JavaScript para rechazar un runtime inutilizable antes de iniciar scripts de usuario
* `Corrección` Rechazar el runtime oficial x86_64 incompatible antes de iniciar el proceso cuando Android usa páginas mayores de 4 KiB, tras aislar el fallo en el límite de 4 KiB de JavaScriptCore fijado, sustituyendo un aborto determinista de Bun por un diagnóstico acotado
* `Mejora` Reducir el requisito mínimo de sistema: se conserva el payload Android oficial y fijado de Bun 1.4.0 y se relaja el límite inferior de soporte de Android 14 (API 34) a Android 13 (API 33), cubriendo más dispositivos
* `Mejora` Identificar la causa raíz de los fallos en versiones antiguas: desde Android 13 el seccomp del sistema permite la syscall raw `close_range` que Bun invoca, mientras que un fallo en dispositivo real con API 31 demuestra que API 28 a 32 requieren parchear el propio Bun y no basta con cambiar el manifest
* `Mejora` Preparar el futuro soporte de Android 9+: se establece un plan de parches del código fuente de Bun reproducible con exactitud (6 parches) y se fijan las entradas de build (NDK y contenedor fijados, 22 dependencias activas de Android release); esto establece una línea experimental separada y no modifica el runtime oficial incluido en los paquetes actuales
* `Mejora` Reforzar los controles de calidad del paquete: cada APK de Debug y Release verifica el ZIP alignment de 16 KB, el contenido ABI exacto y el tamaño y SHA-256 del payload fijado de Bun, y los bytes del payload instalado se cotejan en un dispositivo de prueba con Android 13
* `Mejora` Endurecer la cadena de suministro: se fijan los bytes exactos de 19 archivos fuente de Bun y 17 descargas de toolchain, se inventarían 181 entradas de integridad de Cargo y 172 del registro de Bun, y se añaden un materializer que rechaza sobrescrituras y una precomprobación de build de doble ABI protegida por la puerta `buildReady`
* `Mejora` Ampliar la biblioteca de ejemplos listos para copiar y ejecutar con casos comentados de fetch de red, archivos del espacio de trabajo privado, streaming de stdout/stderr y tipos de TypeScript más completos; añadir una puerta de documentación que exige la directiva `"bun";` en la primera línea y los límites de una sola fuente y sin instalación
* `Mejora` Validar la ejecución con 16 KB en un AVD Android 16 (API 36) forzando PAGE_SIZE=16384: el APK de ABI única `arm64-v8a` supera las 5 pruebas de instrumentación Binder mediante `libndk_translation`, mientras que el payload `x86_64` nativo aborta con código de salida 134 incluso con un script mínimo; por ello no se afirma soporte general de 16 KB
* `Mejora` Cerrar la parte de Cargo de la cadena de suministro experimental para Android 9+: bloquear y materializar los 181 archivos de crates.io (26,354,160 bytes), generar un directory source verificado con checksums y demostrar que el Cargo fijado carga todo el workspace de Bun con `--locked --offline` y un `CARGO_HOME` vacío; este resultado cubre solo las entradas de Cargo y no cierra por sí solo las demás entradas de build
* `Mejora` Cerrar la parte del registro de Bun de esa cadena: resolver 172 referencias del lock en 125 archivos npm únicos para Linux x64 (31,498,870 bytes), reconstruir una cache mínima desde los tarballs bloqueados y superar las tres instalaciones frozen en el contenedor Ubuntu fijado, sin red y con la cache de solo lectura; `esbuild@0.21.5` es la única dependencia con postinstall de confianza
* `Mejora` Completar la puerta de compilación reproducible del runtime parcheado sin distribuirlo: bloquear 155 archivos `.deb` del host (422,223,096 bytes) en una imagen OCI reproducible, ampliar el cierre de Cargo a 206 archivos únicos, ejecutar dos compilaciones limpias y sin red de ambos ABI de 64 bits con resultados idénticos byte a byte, y fijar auditorías ELF en Node puro; pasan las pruebas directas de shell en API 28 y 31, mientras siguen pendientes las puertas de APK y proceso de aplicación
* `Mejora` Implementar assets de Release verificables del código fuente correspondiente: mantener el código separado de los APK en el mismo Release; empaquetar Bun/WebKit/JSC exactos, 19 archivos native, 206 de Cargo y 125 de npm, además de patches, instrucciones de build/relink y un aviso público de licencias; dividir archivos grandes a 1.9 GB, vincular bytes de APK/runtime/source mediante un manifest legible por máquina y SHA256SUMS, y publicar el draft solo tras coincidir todos los SHA-256 de GitHub; esto registra verificación técnica automatizada, no aprobación legal
* `Dependencia` Añadir el runtime de Kotlin Parcelize para que R8 en Release conserve la clase compartida del contrato Parcelable

# v0.1.0

###### 2026/09/01

* `Aviso` Primera versión: cada ejecución procesa un único archivo de script independiente; las funciones integradas de AutoJs6, el puente Java, los proyectos multiarchivo y las importaciones relativas aún no están disponibles
* `Función` Añadir el motor `bun` independiente: escribe `"bun";` en la primera línea de un script para ejecutar JavaScript y TypeScript con el ejecutable Android oficial de Bun 1.4.0; el comando real es `bun run --no-install <source>` y las dependencias nunca se instalan automáticamente
* `Función` Devolver la salida en tiempo real: stdout y stderr se transmiten en fragmentos acotados mediante oneway Binder callback, y el resultado final solo informa estado y diagnóstico sin llevar el flujo de salida completo
* `Función` Ejecución controlable: los scripts se ejecutan en el proceso aislado del plugin `:bun_runtime`, con cancelación explícita, timeout predeterminado de 60 segundos, consulta de información del runtime y prewarming
* `Función` Proporcionar payloads Android oficiales de 64 bits para `arm64-v8a` y baseline `x86_64`, además de paquetes de un solo ABI y `universal`
* `Función` Ofrecer la experiencia completa de plugin: descubrimiento del plugin, activación protegida por permiso (Wake), metadatos PluginInfo completos y documentación de usuario en 10 idiomas
* `Mejora` Adoptar un contrato Binder versionado que transfiere el código fuente por ParcelFileDescriptor, con límite de 16 MiB para el código y de 8 MiB para la salida combinada
* `Mejora` Iniciar Bun desde el directorio read-only de native library de Android y verificar tamaño, SHA-256 y propiedades ELF de los archivos release fijados y los binarios empaquetados
* `Mejora` Verificar que ambos ejecutables empaquetados tienen PT_LOAD alignment de al menos 16 KB, documentando con honestidad que la prueba en un entorno Android real de 16 KB aún no se ha completado
* `Mejora` Generar el README, las instrucciones del centro de plugins y el changelog integrado desde fuentes JSON validadas, con comprobaciones de CI para build, Markdown y artefactos de runtime
* `Mejora` Fijar el mínimo provisional en Android 14 (API 34): en un dispositivo real con API 31 la syscall `close_range` de Bun es terminada por seccomp con `SIGSYS`, un dispositivo Sony con API 33 pasó inesperadamente pero no demuestra portabilidad, y las pruebas de ida y vuelta por Binder con JS y TS pasaron en un dispositivo real con API 35
