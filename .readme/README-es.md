<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <img src="https://bun.sh/logo.svg" alt="Bun Runtime" border="0" width="128" />
  </p>

  <p>Ejecuta JavaScript y TypeScript con el motor Bun independiente en un proceso Android aislado</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=534BAE&label=License"/></a>
  </p>
</div>

******

### Idiomas

******

El archivo README.md actual admite los siguientes idiomas:

- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-en.md)
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ar.md)
- Español [es] # actual
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-fr.md)
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ja.md)
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ru.md)
- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hans.md)
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-TW.md)

******

### Introducción

******

Bun Runtime es un plugin independiente que agrega a AutoJs6 un motor de scripts moderno opcional: [Bun](https://bun.sh/). Una vez instalado y activado el plugin, poner `"bun";` en la primera línea de un archivo JavaScript o TypeScript entrega ese archivo a un motor Bun 1.4.0 real en lugar del motor Rhino integrado, de modo que la sintaxis moderna de JavaScript, TypeScript y las API integradas de Bun como `fetch` quedan disponibles directamente en dispositivos Android.

El plugin funciona de forma sencilla: AutoJs6 envía el contenido del script al plugin, el plugin inicia el ejecutable Android oficial de Bun en su propio proceso aislado, y la salida junto con el resultado final vuelven a la consola de AutoJs6 en tiempo real. Es Bun auténtico, no un alias ni una capa de emulación sobre Rhino o Node.js. En Android 17 o posterior, permita Dispositivos cercanos antes de activar este plugin en el centro de plugins de AutoJs6. También puede gestionar el permiso de red local en los ajustes del plugin. Sin permiso, el plugin permanece desactivado y el inicio automático se omite sin avisos. El permiso pertenece al plugin y es independiente del permiso de AutoJs6.

******

### Instalación y uso

******

1. Prepara el entorno: instala AutoJs6 build 5278 (6.8.0) o posterior en Android 13 (API 33) o posterior.
2. Instala el plugin: descarga e instala el APK que corresponda al dispositivo desde [Releases](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases). Elige `arm64-v8a` para la mayoría de teléfonos y tabletas, `x86_64` para emuladores o dispositivos x86_64, o `universal` si no estás seguro (algo más grande, funciona en ambos).
3. Activa el plugin: abre el centro de plugins de AutoJs6 y activa Bun Runtime. Si el plugin recién instalado aparece detenido, toca la acción `Activar` que muestra el host.
4. Ejecuta un script: pon `"bun";` solo en la primera línea de un archivo JavaScript o TypeScript (incluidas las comillas y el punto y coma) y ejecuta el archivo desde AutoJs6 como siempre.

> Los archivos del proyecto requieren un host que negocie archivos de espacio de trabajo: los scripts bajo project.json/package.json pueden usar importaciones relativas. De lo contrario se envía una sola instantánea de código. Nunca se instalan dependencias automáticamente (--no-install).

******

### Inicio rápido

******

Guarda el siguiente contenido como archivo de script y ejecútalo para confirmar que el motor Bun ha tomado el control de la ejecución:

```javascript
"bun";

console.log(`Bun ${Bun.version}`);
console.log(process.platform);
```

Si todo funciona, la primera línea de salida es `Bun 1.4.0` y la segunda es `android`.

Los archivos TypeScript también se ejecutan directamente, sin compilación previa ni configuración adicional:

```typescript
"bun";

type Greeting = { name: string };
const greeting: Greeting = { name: "AutoJs6" };
console.log(`Hello, ${greeting.name} from Bun ${Bun.version}`);
```

Hay más ejemplos comentados y listos para copiar y ejecutar en [samples/](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/tree/master/samples): solicitudes de red, archivos del espacio de trabajo privado, stdout/stderr y tipos de TypeScript. Todos respetan los límites actuales de una sola fuente y `--no-install`.

******

### Funciones

******

- Un motor Bun real: los scripts los ejecuta directamente el ejecutable Android oficial de Bun 1.4.0, sin transpilación y sin reenvío a otros motores de AutoJs6.
- TypeScript listo para usar: los archivos TS se ejecutan directamente sin paso de compilación ni configuración extra, y funcionan la sintaxis moderna de JavaScript, la sintaxis ESM dentro de un solo archivo y las API de Bun disponibles en la compilación Android fijada.
- Ejecución transparente: la salida como `console.log` vuelve a la consola de AutoJs6 en tiempo real, y el resultado final informa del estado de salida, la duración y si la ejecución agotó el tiempo o fue cancelada.
- Estable y controlable: cada script se ejecuta en un proceso aislado del plugin, puede cancelarse en cualquier momento y se termina automáticamente al agotarse el tiempo, así que un script problemático nunca arrastra a AutoJs6.
- Procedencia verificable del motor: el ejecutable Bun incluido corresponde byte a byte a la versión oficial, y su tag, commit, tamaño, SHA-256 y propiedades ELF se verifican durante la compilación y en CI.
- Entrega totalmente localizada: los metadatos del plugin, las instrucciones del centro de plugins, el README y el changelog cubren 10 idiomas, todos generados desde un único conjunto de fuentes validado.
- Conversiones OpenCC y API habituales de imagen mediante el cliente del host, con lectura de píxeles, codificación, transformaciones, búsquedas de color y liberación de imágenes por ejecución; el acceso a archivos del host requiere un permiso separado desactivado por defecto.
- Bun ofrece captura de pantalla con permiso independiente, consentimiento de Android, limpieza al cancelar o expirar y nueva solicitud.
- Bun screenRecorder genera MP4 H.264 con audio AAC opcional del micrófono, aplicaciones o mezcla y capturas durante la grabación, con permisos de audio independientes y limpieza al cancelar.
- API de accesibilidad, aplicaciones y portapapeles de Bun alineadas con Node.js, con permisos independientes y aplicaciones empaquetadas.
- API de archivos y almacenamiento persistente de Bun, con permisos independientes y almacenamiento compartido con Node.js.
- API database/sqlite del anfitrión para Bun y Workers de Node.js, con consultas parametrizadas, transacciones y persistencia.
- Muestras y suscripciones de sensores para Bun y Workers de Node.js, con cancelación y liberación automática de escuchas.
- Shell del anfitrión con flujos, autorización Shizuku y limpieza de procesos para Bun, Node.js y Workers.

******

### Limitaciones actuales

******

- Los archivos del proyecto requieren un host que negocie archivos de espacio de trabajo: los scripts bajo project.json/package.json pueden usar importaciones relativas. De lo contrario se envía una sola instantánea de código. Nunca se instalan dependencias automáticamente (--no-install).
- No se inyectan globales de Rhino. Use el SDK explícito para las API documentadas de texto, imagen, captura, UI/Compose, WebView y automatización. Las API no enumeradas y los objetos Java arbitrarios no están admitidos.
- Sin puente Java: los scripts Bun no pueden acceder directamente a clases u objetos Java del proceso de AutoJs6.
- Sin promesa de toolchain completo de Bun: `bunx`, la generación de ejecutables en el dispositivo, la compilación C en runtime y los addons nativos arbitrarios quedan fuera del alcance admitido.
- No es un sandbox de seguridad: un script Bun se ejecuta como código de confianza en el proceso del plugin y puede usar los permisos concedidos al plugin, así que ejecuta solo scripts en los que confíes.

******

### Preguntas frecuentes

******

#### Por qué funciones de AutoJs6 como `click()` y `toast()` no están disponibles en los scripts Bun?

Importe `process.env.AUTOJS6_HOST_CLIENT_MODULE` y espere a `createHostClient()`. El anfitrión build 5572 con Bun Runtime 0.3.0 proporciona `host.app`, `host.accessibility` y `host.clipboard`. Active sus permisos independientes en el centro de plugins; los gestos también necesitan `accessibility.gesture`. Los proyectos empaquetados declaran los mismos permisos. Se mantienen las reglas Android de accesibilidad y acceso al portapapeles en primer plano. Consulte [Host API](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/host-api.md). API de archivos y almacenamiento persistente de Bun, con permisos independientes y almacenamiento compartido con Node.js. (`host.files`, `host.storage`, `host.storages`; `files.control`, `storage.control`.)

#### Puedo usar paquetes npm?

No instalándolos en el dispositivo. El plugin siempre ejecuta con `--no-install` y nunca descarga dependencias. Si de verdad se necesita una biblioteca de terceros, empaqueta primero el script y sus dependencias JS puras en un solo archivo en un ordenador, por ejemplo con `bun build`, y ejecuta ese archivo en el dispositivo; los paquetes que dependen de addons nativos no pueden usarse de esta forma.

#### Puede un script hacer `import` de otros archivos del proyecto?

Los archivos del proyecto requieren un host que negocie archivos de espacio de trabajo: los scripts bajo project.json/package.json pueden usar importaciones relativas. De lo contrario se envía una sola instantánea de código. Nunca se instalan dependencias automáticamente (--no-install).

#### Por qué el mínimo es Android 13?

Bun invoca la llamada al sistema `close_range` de Linux (syscall 436), que la lista de permitidos de seccomp para apps en Android 12L y anteriores no incluye, así que el proceso Bun muere con `SIGSYS` (reproducido en un dispositivo real con API 31). Android 13 permite la llamada, y las pruebas en dispositivos reales con API 33 y API 35 pasaron. Dar soporte a versiones anteriores requiere parchear Bun; consulta la hoja de ruta para ver el progreso.

#### Qué ocurre cuando un script agota el tiempo o imprime demasiado?

Una ejecución está limitada a 60 seconds por defecto; al agotarse el tiempo, el proceso Bun se termina y el resultado se marca como expirado. Cuando la salida combinada de stdout y stderr supera 8 MiB, la ejecución termina con un error de límite de salida en lugar de truncarse en silencio. En ambos casos, divide la tarea o reduce la cantidad de salida.

#### Se admiten dispositivos con páginas de 16 KB?

16 KB: las comprobaciones de alineación ELF y APK pasan. En Samsung SM-A566B (Android 16 / API 36, PAGE_SIZE=16384), el APK de desarrollo v0.2.1 solo arm64 con Bun oficial pasó las 8 pruebas de Binder dos veces sin traducción. El resultado anterior de ARM64 en un AVD x86_64 sigue siendo solo mediante traducción; x86_64 nativo aborta incluso con un script mínimo con código 134. Es evidencia de desarrollo limitada al dispositivo, no aceptación de un APK de Release publicado ni soporte general de 16 KB.

#### Qué APK debo instalar?

La mayoría de teléfonos y tabletas usan `arm64-v8a`. Usa `x86_64` baseline para emuladores o dispositivos x86_64. Si no estás seguro, instala `universal`, que contiene ambos ABI y es algo más grande pero la opción más segura.

#### Dónde puedo resolver problemas de instalación y ejecución?

Consulta la [guía de solución de problemas (en chino)](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/troubleshooting.md) para un script mínimo, comprobaciones de activación, Android, ABI, tamaño de página, tiempo de espera, límites de salida e importaciones, y los datos necesarios para informar de un fallo.

******

### Compatibilidad

******

- Motor: Bun oficial 1.4.0, tag `bun-v1.4.0`, revision `1.4.0+34cbb9a40`, commit [`34cbb9a40b4bd1bd767d134a7065e66c2432a676`](https://github.com/oven-sh/bun/commit/34cbb9a40b4bd1bd767d134a7065e66c2432a676).
- Sistema: Android 13 (API 33) o posterior, con ejecutables oficiales de 64 bits para `arm64-v8a` y `x86_64` baseline. Android 9 a 12L (API 28 a 32) aún no se admiten; las preguntas frecuentes de arriba explican el motivo. Las pruebas en dispositivos reales con API 33 y API 35 pasaron.
- Host: AutoJs6 build 5278 o posterior, con contrato Bun runtime versión 1.
- Límites por ejecución: código fuente de hasta 16 MiB, salida combinada de stdout y stderr de hasta 8 MiB y timeout predeterminado de 60 seconds.
- Paquetes: los APK de un solo ABI mantienen la instalación más pequeña, mientras que el APK `universal`, más grande, contiene los dos ABI admitidos.
- Evidencia de pruebas: la [matriz de compatibilidad generada (en chino)](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/compatibility/MATRIX.md) enumera dispositivos, niveles de API, ABI, tamaños de página y resultados de cada conjunto registrado. Las ejecuciones oficiales, experimentales, traducidas y fallidas conservan su propio alcance; estos registros no amplían el soporte publicado.

******

### Permisos e integridad

******

- Un supervisor separado, fijado y de solo lectura gestiona el tiempo máximo, la cancelación y los límites de salida, incluso si el script ignora SIGTERM. Recoge el proceso Bun directo; no es una zona aislada ni un gestor de todos los descendientes desconectados.
- Los componentes exportados de activación (Wake), info y runtime están protegidos por `org.autojs.permission.PLUGIN`, y AutoJs6 sigue realizando sus comprobaciones normales de autorización de plugins.
- La instantánea del script se guarda en un directorio privado por ejecución, y el ejecutable Bun se inicia desde el directorio de bibliotecas nativas de solo lectura de Android en lugar de copiarse a almacenamiento escribible.
- El lock del repositorio registra tanto los archivos oficiales de la versión como los binarios empaquetados en el APK; CI rechaza cualquier desviación de tamaño, SHA-256 o propiedades ELF antes de compilar.
- El plugin declara acceso a Internet porque los scripts Bun de confianza pueden usar API de red como `fetch`. El plugin no es un sandbox; ejecuta solo scripts en los que confíes.

******

### Errores de ejecución y soluciones

******

Los mensajes usan el idioma de Android para el complemento. Los detalles de diagnóstico de bajo nivel y la salida de Bun pueden seguir en inglés.

- Si Bun Runtime no está activado o habilitado, abre el Centro de complementos en AutoJs6, autoriza y habilita el complemento y usa Activar si el anfitrión lo muestra.
- El complemento oficial requiere Android 13 (API 33) o posterior. No puede ejecutarse en Android 9 a 12L; reducir el requisito del manifiesto no hace compatible el entorno de ejecución.
- `TIMEOUT`: La ejecución de Bun agotó el tiempo de espera. Acorta la tarea o ajusta el tiempo de ejecución dentro del límite permitido.
- `OUTPUT_LIMIT`: La salida de Bun superó el límite de bytes configurado. Reduce la salida de stdout y stderr y ejecuta el script de nuevo.
- `RUNTIME_UNAVAILABLE`: Bun Runtime no está disponible. Comprueba la compatibilidad del dispositivo y reinstala el complemento si sus archivos están incompletos.

******

### Interfaz del plugin

******

Esta sección está dirigida a desarrolladores del host AutoJs6 y de plugins; los usuarios normales pueden omitirla. Los identificadores y límites estables son:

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

`BunRuntimeService` se descubre mediante la acción `org.autojs.plugin.bun.RUNTIME` y la categoría `bun`. Recibe el código mediante `ParcelFileDescriptor` y un ID de ejecución en la solicitud, y ejecuta `bun run --no-install <source>` mientras permanece activa la llamada sincrónica `runScript`. Stdout y stderr se envían solo en fragmentos limitados mediante el callback oneway. El Bundle terminal devuelto y el evento `finished` contienen campos de estado y resumen diagnóstico, nunca los streams completos, para mantener cada transacción Binder bajo su límite. El servicio admite cancelación explícita y precalentamiento y vive en `:bun_runtime`.

16 KB: las comprobaciones de alineación ELF y APK pasan. En Samsung SM-A566B (Android 16 / API 36, PAGE_SIZE=16384), el APK de desarrollo v0.2.1 solo arm64 con Bun oficial pasó las 8 pruebas de Binder dos veces sin traducción. El resultado anterior de ARM64 en un AVD x86_64 sigue siendo solo mediante traducción; x86_64 nativo aborta incluso con un script mínimo con código 134. Es evidencia de desarrollo limitada al dispositivo, no aceptación de un APK de Release publicado ni soporte general de 16 KB.

******

### Hoja de ruta

******

La hoja de ruta responde dos preguntas: qué funciona ahora y qué viene después. Los elementos marcados describen el comportamiento real de la versión actual; los elementos sin marcar (proyectos multiarchivo, un puente de capacidades de AutoJs6, soporte más amplio de versiones de Android, actualizaciones de Bun y más) son planes, no promesas de soporte actual.

- [Ver ROADMAP.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/ROADMAP.md)

******

### Historial de versiones

******

#### v0.23.0

_2026/12/03_

- `Función` host.camera coincide con el módulo camera de los scripts AutoJs6 (requiere 3-Prism Camera 1.0.0 o posterior y AutoJs6 6.8.1 o posterior): lista las lentes, toma fotos y abre una sesión para analizar fotogramas uno a uno y controlar el flash, el zoom, la exposición y el enfoque, con resultados como Promise; cada fotograma se recicla automáticamente al terminar su callback, y cuando un script se retrasa, los fotogramas nuevos reemplazan a los anteriores y se cuentan como descartados; solo se requiere la nueva autorización camera.control: ni el análisis de fotogramas ni las fotos necesitan autorización de imagen (las fotos se reciclan con host.camera.recycle); samples/camera-frames.bun.js demuestra el análisis fotograma a fotograma y la toma de fotos
- `Función` Al cerrarse una sesión de cámara, el evento close indica el motivo (script, host, pluginUi, cameraDisconnected, policy, error); cuando el usuario toma el control de la cámara en la interfaz de 3-Prism Camera (pluginUi), la ejecución actual termina, igual que en los scripts AutoJs6
- `Función` host.video / host.audio coinciden con los módulos video / audio de los scripts AutoJs6 (requiere AutoJs6 6.8.1 o posterior; el procesamiento como recortar y convertir requiere además 3-Slate Studio): la grabación de pantalla y de sonido, la información multimedia, el recorte, la concatenación, el cambio de velocidad, la transcodificación, la extracción de fotogramas, la conversión a GIF, la mezcla, los subtítulos y los demás métodos, junto con sus formas Async, devuelven Promise; onProgress en las opciones recibe el progreso y onStop se ejecuta al terminar una grabación; se requiere la nueva autorización mediastudio.control, la grabación de pantalla requiere además las autorizaciones screen.capture y screen.record, grabar el sonido del micrófono (audio.record incluido) requiere además la autorización screen.record.microphone y grabar el sonido reproducido requiere además las autorizaciones screen.capture y screen.record.playback
- `Función` host.speech.prepare / prepareAsync / release y host.speech.resident coinciden con el módulo speech de los scripts AutoJs6 (requiere AutoJs6 6.8.1 o posterior y una versión de 3-Macaw Speech que admita la carga anticipada y la palabra de activación permanente): prepare carga de antemano los motores de voz, con keepLoaded siguen cargados después de que termine el script, y release devuelve los motores conservados; host.speech.resident lee y escribe las palabras de activación permanentes y sus acciones, activa o desactiva la activación permanente y recibe las detecciones con on('hit'); basta la autorización speech.control existente, todos los resultados son Promise, y cuando el plugin o AutoJs6 no los admite, las llamadas se rechazan con FEATURE_UNAVAILABLE y host.speech.resident.enabled vale false
- `Función` host.pdf coincide con el módulo pdf de los scripts AutoJs6 (requiere 3-Paper PDF 1.0.0 o posterior y AutoJs6 6.8.1 o posterior): la lectura de la información, el texto, el índice y las imágenes, la búsqueda, el renderizado de páginas como imágenes, la unión (displayNames en las opciones fija el título de cada archivo en el índice), la división, la extracción, la eliminación, la reordenación y la rotación de páginas, la creación de PDF a partir de imágenes, texto o HTML, el cifrado y el descifrado, la apertura de documentos y del visor y los demás métodos, junto con sus formas Async, devuelven Promise que cancel(), un signal (AbortSignal) o timeoutMs (milisegundos) en las opciones puede cancelar (con signal y timeoutMs, gana el primero que llegue), y onProgress en las opciones recibe el progreso; text devuelve {texts, pages, sources}, el array del índice que devuelve outline lleva también truncated, que vale true cuando el índice era demasiado grande y solo se devolvió su comienzo, y render escribe un archivo PNG por defecto o devuelve Base64 cuando encoding es 'base64', y los resultados que escriben archivos llevan, junto a warnings (avisos en inglés), warningCodes, un código fijo por aviso que permite mostrar un texto propio según el código (requiere 3-Paper PDF 1.1.0, null con versiones anteriores); se requiere la nueva autorización pdf.control, y reconocer páginas con OCR requiere además la autorización ocr.control
- `Función` host.pdf añade los métodos de los scripts AutoJs6 para leer y rellenar formularios (forms, fillForm), añadir marcas de agua (watermark), encabezados, pies de página y números de página (stamp), añadir una capa de texto (addTextLayer), comprimir (compress), modificar la información del documento (setInfo) y el índice (setOutline) y crear PDF con texto buscable (makeSearchable), junto con sus formas Async, también en los documentos abiertos (requiere 3-Paper PDF 1.1.0 o posterior; con 1.0.0 se rechazan con UNSUPPORTED y un aviso para actualizar); usan la autorización pdf.control, y makeSearchable requiere además la autorización ocr.control; los campos llamados signal o timeoutMs en los values de fillForm se rellenan como campos del formulario, no se toman como opciones de cancelación
- `Función` Los argumentos de host.pdf de más de 32 KiB llegan a AutoJs6 automáticamente a través de un archivo temporal privado del plugin, de modo que se puede reescribir un índice largo o generar un PDF a partir de un texto largo; los argumentos admiten hasta unos 16 MiB y los mayores fallan con un error que indica el límite (requiere AutoJs6 6.8.1 o posterior)
- `Función` host.xlsx coincide con el módulo xlsx de los scripts AutoJs6 (requiere 3-Tally Sheet 1.0.0 o posterior y AutoJs6 6.8.1 o posterior): la lectura y escritura de hojas xlsx, xls, csv y tsv, la adición de filas, la conversión de formatos, la unión, la división y la eliminación de duplicados, el cifrado y el descifrado, la apertura de libros para editar celdas, estilos, celdas combinadas, formatos condicionales y validación de datos, la escritura en flujo de hojas grandes, la apertura del visor de hojas y los demás métodos, junto con sus formas Async, devuelven Promise que cancel() puede cancelar, y onProgress en las opciones recibe el progreso; sheet.eachRow llama a una función por cada bloque de filas o lee los bloques con for await, y las fechas se leen y escriben como Date; se requiere la nueva autorización xlsx.control, que cubre la lectura, la escritura de archivos y el visor
- `Función` Las hojas de host.xlsx tienen las propiedades dinámicas index, rows, cols y dimension de los scripts AutoJs6, y cada lectura devuelve una Promise del valor actual; las sesiones del visor de hojas tienen los mismos miembros de eventos que en los scripts AutoJs6 (emit, emitSticky, prependListener, listeners, setMaxListeners, etc.); en la escritura en flujo, las llamadas sin await también se ejecutan en el orden del script, y tras fallar un envío o cancelarse con cancel(), solo se vuelven a enviar las filas que el plugin aún no ha aceptado, sin escribir ninguna fila dos veces
- `Función` host.xlsx añade los métodos de los scripts AutoJs6 para rellenar plantillas (fill), convertir hojas en imágenes (renderImage, también en hojas abiertas), añadir, leer, modificar y eliminar los gráficos de una hoja (addChart, charts, updateChart, removeChart) y añadir gráficos durante la escritura en flujo (writer.addChart), junto con sus formas Async (requiere 3-Tally Sheet 1.1.0 o posterior; con 1.0.x se rechazan con UNSUPPORTED y un aviso para actualizar); sin ruta de salida, renderImage devuelve una imagen como las de host.images, que se libera con host.images.recycle; estos métodos también necesitan solo la autorización xlsx.control; con 3-Tally Sheet 1.1.0 también se pueden leer y escribir hojas de cálculo ods (salvo con la escritura en flujo)
- `Función` XlsxError de host.xlsx incluye las propiedades cause, sheet y ref cuando se conocen, como en los scripts AutoJs6; cuando renderImage se rechaza con LIMIT_EXCEEDED por superar los límites de una sola imagen, la propiedad maxScale indica la mayor escala (scale) que cabe
- `Función` Opción format del método host.xlsx.fill, para elegir el formato de salida (xlsx, xlsm, xls u ods), con prioridad sobre la extensión de la ruta de salida
- `Mejora` La obtención y el reciclaje de fotogramas del análisis de cámara no cuentan para el límite de 1024 llamadas al anfitrión por ejecución, por lo que los análisis largos no se interrumpen por ello
- `Mejora` Las llamadas que consultan el progreso y los resultados durante una grabación o un procesamiento no cuentan para el límite de 1024 llamadas al anfitrión por ejecución, por lo que las grabaciones o procesamientos largos no se interrumpen por ello
- `Mejora` Las declaraciones TypeScript de host.video / host.audio (generadas a partir de las del plugin Node.js) siguen las opciones de 3-Slate Studio punto por punto: las opciones y resultados de cada método y los campos de una línea de tiempo de compose tienen tipos exactos, que el editor puede sugerir y comprobar; las formas que el plugin no acepta (el formato webp de frames, height en frame / thumbnail, una cadena dither en toGif) desaparecen de las declaraciones, y flip acepta both; sin tamaño, host.video.record toma un tamaño predeterminado adecuado a los codificadores H.264 del dispositivo
- `Mejora` La declaración TypeScript de host.images.getScreenCaptureOptions incluye las propiedades shared y participants (requiere AutoJs6 6.8.1 o posterior), que indican si esta ejecución comparte su sesión de captura de pantalla con otros scripts, ejecuciones o páginas web y cuántos participantes tiene la sesión en ese momento
- `Mejora` Las declaraciones TypeScript de host.speech (generadas a partir de las del plugin de Node.js) incorporan las nuevas opciones y campos de 3-Macaw Speech 1.7.0 (requiere AutoJs6 6.8.1 o posterior): la opción timestamps del reconocimiento, de listen y del thenListen de wake con las palabras con tiempos (words) de los resultados, el autoYield de wake (ceder el micrófono mientras otra aplicación graba), el autoYield de host.speech.resident.set y los paused / autoYield que devuelve get, el código de error MICROPHONE_BUSY y los nombres de función speechTimestamps, speechPause y speechAutoYield; pausar y reanudar la activación solo se ofrece en los scripts de AutoJs6, host.speech no tiene esos miembros
- `Mejora` En las aplicaciones empaquetadas con AutoJs6 6.8.1 o posterior, host.gallery, host.camera, host.terminal, host.installer, host.plugins.tools y host.yolo no están disponibles (estos módulos solo se ofrecen en AutoJs6) y se comportan como en los scripts de AutoJs6: isAvailable devuelve false, terminal.state devuelve 'unavailable', installer.status devuelve {available: false, reason}, installer.authorizer.available y plugins.tools.list / providers devuelven un array vacío, y los demás métodos se rechazan con PACKAGED_APP_UNAVAILABLE, esté o no instalado el plugin correspondiente en el dispositivo
- `Mejora` En las aplicaciones empaquetadas con AutoJs6 6.8.1 o posterior, host.video / host.audio solo pueden grabar y host.files.batchRename solo conserva sus miembros de historial (el procesamiento y el cambio de nombre necesitan plugins que solo se usan en AutoJs6), y se comportan como en los scripts de AutoJs6: isAvailable de video / audio devuelve false y cancelAll devuelve 0, batchRename.isAvailable devuelve false, history devuelve un array vacío, deleteHistory devuelve false, clearHistory devuelve 0, undo se rechaza con UNDO_UNAVAILABLE, y los demás métodos se rechazan con PACKAGED_APP_UNAVAILABLE, esté o no instalado el plugin correspondiente en el dispositivo
- `Mejora` Se reescribieron las instrucciones del Centro de plugins en cinco partes: primeros pasos, funciones principales, uso en scripts, requisitos y preguntas frecuentes
- `Mejora` Los enlaces a la documentación de AutoJs6 en las instrucciones del Centro de plugins, el README y los comentarios de las declaraciones TypeScript (host-client.d.mts) apuntan ahora a GitHub Pages (supermonster003.github.io/AutoJs6-Documentation)

#### v0.22.0

_2026/11/01_

- `Función` Bun.file y node:fs pueden leer y escribir en el almacenamiento compartido (como /sdcard): el plugin declara "Acceso a todos los archivos", que debe habilitarse en los ajustes del sistema; si un script informa EACCES / EPERM en ese almacenamiento, AutoJs6 muestra un aviso que permite abrir esos ajustes, como máximo una vez por ejecución y sin cambiar el error
- `Función` Las funciones host util, species, s13n, cvt, fmt, jsox, pinyin y las funciones globales de datos coinciden con los scripts AutoJs6
- `Función` Los miembros host colors / Color, files, zip, mime, el registro de tiempos, storages y mediainfo coinciden con los scripts AutoJs6; funciones globales open, Color, axios, dayjs, pangu, cheerio e i18n
- `Función` Los módulos host app, shell, shizuku y ShellProcess coinciden con los scripts AutoJs6 y devuelven resultados como Promise
- `Función` Los miembros host autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build y las extensiones de notifications coinciden con los scripts AutoJs6; host.global.install() instala las funciones globales del sistema y R en globalThis
- `Función` Los miembros host device, sensors y media coinciden con los scripts AutoJs6
- `Función` Los miembros host ui, floaty, web, compose, terminal, toast y console coinciden con los scripts AutoJs6, con interfaces mostradas en AutoJs6; se requieren las nuevas autorizaciones terminal.control, floaty.control, floaty.raw y floaty.touch
- `Función` Los miembros host automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector y los oyentes de teclas/toques de events coinciden con los scripts AutoJs6; se requieren las nuevas autorizaciones accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control y yolo.control
- `Función` Los miembros host colors.theme, gallery (requiere 3-Maple Image), files.batchRename (requiere Batch Rename), speech.speaker, speech.diarize, speech.detectLanguage y speech.tag; se requieren las nuevas autorizaciones theme.control, gallery.control y batchrename.control, desactivadas de forma predeterminada; las aplicaciones empaquetadas con firma independiente no pueden llamar a 3-Maple Image ni Batch Rename
- `Función` Los objetos Flow ofrecen await() y sync(timeout), ambos devuelven Promise y se usan como await chain.sync(); superar timeout (milisegundos) rechaza con TIMEOUT mientras el flujo continúa, igual que en los scripts AutoJs6
- `Corrección` Un waitFor de una sesión terminal seguido inmediatamente de write podía perder una salida reflejada muy rápidamente y agotar el tiempo de espera
- `Corrección` Llamar a web.cancelFileChooser() inmediatamente después de chooseFiles() podía dejar abierto el selector de archivos
- `Corrección` Las rutas relativas de files.open, files.toFile y zip no se resolvían desde el directorio del script, impidiendo encontrar archivos junto a él
- `Corrección` shell.exec podía fallar ocasionalmente con ERR_STREAM_DESTROYED al ejecutar comandos que terminaban muy rápido
- `Corrección` WIDTH / HEIGHT y el escalado de setScreenMetrics no usaban las dimensiones completas de la pantalla
- `Mejora` El máximo de autorizaciones del anfitrión por solicitud aumenta de 64 a 128
- `Mejora` Los resultados ocr incluyen un objeto extras de solo lectura, y las declaraciones incluyen opciones de reconocimiento como useOpenCL y mergeLine
- `Mejora` Las declaraciones de host.speech.models.list incluyen updateAvailable y latestVersionCode para detectar nuevas versiones de los modelos instalados (requiere 3-Macaw Speech 1.4.0 o posterior)

#### v0.21.0

_2026/10/22_

- `Función` Control de tareas ai.agent, eventos y contexto/resultados de scripts registrados para Node.js, Bun y Workers, con autorización explícita para las aplicaciones empaquetadas

##### Más historial de versiones

- [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/app/src/main/assets/doc/CHANGELOG-es.md)

******

### Compilación y verificación

******

Git LFS debe materializar los dos binarios fijados antes de verificar o empaquetar con Gradle. Las comprobaciones locales estándar se muestran abajo. Se requieren JDK 17 o posterior, Node.js y Android SDK 36.

```powershell
node tools\bun-runtime\verify-runtime.mjs
node --test tools\bun-runtime\release\release-asset-common.test.mjs
py .python\generate_markdown.py --check
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug :app:assembleDebugAndroidTest :app:lintDebug
```

******

### Localización y generación de documentos

******

Edita los JSON y las plantillas Markdown y ejecuta `py .python/generate_markdown.py`. No edites a mano los README, changelog o archivos de instrucciones generados. `--check` valida sin escribir la forma de los idiomas, la versión, los recursos, los artefactos huérfanos y las diferencias de generación.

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

### Licencia

******

El código del plugin usa [Mozilla Public License 2.0](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE). El ejecutable oficial de Bun incluye código de Bun bajo MIT, JavaScriptCore y WebKit enlazados estáticamente bajo LGPL-2 y otros componentes con sus propias licencias. Los Releases aplicables publican un aviso de licencia/relinking y los assets de código fuente correspondiente separados de los APK en el mismo Release, con un manifest legible por máquina y SHA256SUMS verificados mediante controles técnicos automatizados. Consulta [Third-Party Notices](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md) y el [LICENSE.md](https://github.com/oven-sh/bun/blob/bun-v1.4.0/LICENSE.md) fijado de Bun.

******

### Enlaces

******

- Proyecto AutoJs6: https://github.com/SuperMonster003/AutoJs6
- Sitio oficial de Bun: https://bun.sh/
- Versión fijada de Bun: https://github.com/oven-sh/bun/releases/tag/bun-v1.4.0
- Avisos de terceros: https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/16kb.md)
