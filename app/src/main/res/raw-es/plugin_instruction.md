Bun Runtime permite que AutoJs6 ejecute JavaScript y TypeScript con el motor Bun 1.4.0: los archivos que empiezan por `"bun";` se ejecutan en el proceso independiente de este plugin, TypeScript se ejecuta sin compilar y las API integradas de Bun como `fetch` funcionan directamente. Los scripts también pueden llamar a capacidades autorizadas de AutoJs6 mediante el cliente del host.

### Primeros pasos

1. Compruebe que este plugin está activado en el Centro de plugins de AutoJs6.
2. Escriba `"bun";` solo en la primera línea de un archivo JavaScript o TypeScript y ejecute el archivo en AutoJs6 como de costumbre.
3. Cuando un script necesite capacidades de AutoJs6 (por ejemplo captura de pantalla, archivos o accesibilidad), abra la configuración de este plugin en el Centro de plugins y active los interruptores correspondientes en "Puente de capacidades de Bun".

### Funciones principales

- **Motor Bun**: el ejecutable oficial de Bun 1.4.0 para Android, con JavaScript moderno, TypeScript y las API integradas de Bun.
- **Capacidades de AutoJs6**: use toast, imágenes y captura de pantalla, grabación de pantalla, archivos y almacenamiento, accesibilidad, portapapeles y otras capacidades de AutoJs6 mediante el cliente del host; cada capacidad se autoriza por separado en "Puente de capacidades de Bun".
- **Proceso independiente**: cada script se ejecuta en el proceso propio de este plugin, se puede detener en cualquier momento, termina automáticamente al agotarse el tiempo y sus errores no afectan a AutoJs6.

### Uso en scripts

El `"bun";` de la primera línea hace que este plugin ejecute el archivo; lo mismo vale para los archivos TypeScript:

```js
"bun";

console.log(`Bun ${Bun.version}`, process.platform);
const hash = new Bun.CryptoHasher("sha256").update("AutoJs6").digest("hex");
console.log(hash);
```

Para usar capacidades de AutoJs6, cargue el cliente del host desde la ruta que indica la variable de entorno. Las llamadas devuelven Promise y la capacidad debe estar activada en "Puente de capacidades de Bun":

```js
"bun";

const sdk = await import(process.env.AUTOJS6_HOST_CLIENT_MODULE);
const host = await sdk.createHostClient();

console.log(host.capabilities);
await host.toast("Hello from Bun");
```

- Los scripts Bun no tienen las funciones globales de AutoJs6 (como `click()` o `images`); llame siempre a través de `host` y, si hace falta, compruebe antes una capacidad con `host.hasCapability(name)`.
- Este plugin no instala dependencias npm en el dispositivo. Para bibliotecas de terceros, empaquete primero el script y sus dependencias de JavaScript puro en un solo archivo con `bun build` en un ordenador.

### Requisitos

- Android 13 o posterior y AutoJs6 6.8.0 o posterior; se admiten dispositivos arm64-v8a y x86_64.
- Capacidades como pdf, xlsx y camera necesitan AutoJs6 6.8.1 o posterior, y algunas también necesitan el plugin que ofrece la función.
- La captura de pantalla, la grabación de audio, la accesibilidad y capacidades similares también necesitan el permiso de Android correspondiente, además de su interruptor en "Puente de capacidades de Bun".
- En Android 17 y posteriores, permita los dispositivos cercanos para este plugin en el aviso "Acceso a la red local" antes de activarlo.

### Preguntas frecuentes

**Motivos por los que se rechaza una llamada `host` en un script**

La capacidad no está activada en "Puente de capacidades de Bun", o la versión instalada de AutoJs6 no la admite. Una vez activada, se aplica a partir de la siguiente ejecución.

**Importación de otros archivos de un proyecto**

Es posible. Cuando el script está en un proyecto con `project.json` o `package.json`, puede importar archivos del proyecto con rutas relativas; un archivo de script independiente se envía solo.

**Gestión de errores de ejecución**

- Si Bun Runtime no está activado o habilitado, abre el Centro de complementos en AutoJs6, autoriza y habilita el complemento y usa Activar si el anfitrión lo muestra.
- El complemento oficial requiere Android 13 (API 33) o posterior. No puede ejecutarse en Android 9 a 12L; reducir el requisito del manifiesto no hace compatible el entorno de ejecución.
- `TIMEOUT`: La ejecución de Bun agotó el tiempo de espera. Acorta la tarea o ajusta el tiempo de ejecución dentro del límite permitido.
- `OUTPUT_LIMIT`: La salida de Bun superó el límite de bytes configurado. Reduce la salida de stdout y stderr y ejecuta el script de nuevo.
- `RUNTIME_UNAVAILABLE`: Bun Runtime no está disponible. Comprueba la compatibilidad del dispositivo y reinstala el complemento si sus archivos están incompletos.

Consulte [Documentación de AutoJs6 > Runtime APIs](https://supermonster003.github.io/AutoJs6-Documentation/#/runtimeApis) para todas las capacidades del cliente del host y la [página del proyecto](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime) para más información.
