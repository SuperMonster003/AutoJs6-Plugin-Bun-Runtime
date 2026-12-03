Bun Runtime permet à AutoJs6 d'exécuter du JavaScript et du TypeScript avec le moteur Bun 1.4.0: les fichiers qui commencent par `"bun";` s'exécutent dans le processus séparé de ce plugin, le TypeScript s'exécute sans compilation et les API intégrées de Bun comme `fetch` fonctionnent directement. Les scripts peuvent aussi appeler des capacités autorisées d'AutoJs6 via le client hôte.

### Prise en main

1. Vérifiez que ce plugin est activé dans le Centre des plugins d'AutoJs6.
2. Écrivez `"bun";` seul sur la première ligne d'un fichier JavaScript ou TypeScript, puis exécutez le fichier dans AutoJs6 comme d'habitude.
3. Lorsqu'un script a besoin de capacités d'AutoJs6 (capture d'écran, fichiers ou accessibilité par exemple), ouvrez les paramètres de ce plugin dans le Centre des plugins et activez les commutateurs correspondants dans "Pont de capacités Bun".

### Fonctionnalités principales

- **Moteur Bun**: l'exécutable Android officiel de Bun 1.4.0, avec le JavaScript moderne, le TypeScript et les API intégrées de Bun.
- **Capacités d'AutoJs6**: utilisez toast, les images et la capture d'écran, l'enregistrement de l'écran, les fichiers et le stockage, l'accessibilité, le presse-papiers et d'autres capacités d'AutoJs6 via le client hôte; chaque capacité est autorisée séparément dans "Pont de capacités Bun".
- **Processus séparé**: chaque script s'exécute dans le processus propre à ce plugin, peut être arrêté à tout moment, se termine automatiquement à l'expiration du délai, et ses erreurs n'affectent pas AutoJs6.

### Utilisation dans les scripts

Le `"bun";` de la première ligne confie le fichier à ce plugin; il en va de même pour les fichiers TypeScript:

```js
"bun";

console.log(`Bun ${Bun.version}`, process.platform);
const hash = new Bun.CryptoHasher("sha256").update("AutoJs6").digest("hex");
console.log(hash);
```

Pour utiliser les capacités d'AutoJs6, chargez le client hôte depuis le chemin donné par la variable d'environnement. Les appels renvoient des Promise, et la capacité doit être activée dans "Pont de capacités Bun":

```js
"bun";

const sdk = await import(process.env.AUTOJS6_HOST_CLIENT_MODULE);
const host = await sdk.createHostClient();

console.log(host.capabilities);
await host.toast("Hello from Bun");
```

- Les scripts Bun n'ont pas les fonctions globales d'AutoJs6 (comme `click()` ou `images`); passez toujours par `host`, et vérifiez au besoin une capacité avec `host.hasCapability(name)`.
- Ce plugin n'installe pas de dépendances npm sur l'appareil. Pour des bibliothèques tierces, regroupez d'abord le script et ses dépendances en JavaScript pur en un seul fichier avec `bun build` sur un ordinateur.

### Prérequis

- Android 13 ou version ultérieure et AutoJs6 6.8.0 ou version ultérieure; les appareils arm64-v8a et x86_64 sont pris en charge.
- Les capacités telles que pdf, xlsx et camera nécessitent AutoJs6 6.8.1 ou version ultérieure, et certaines nécessitent aussi le plugin qui fournit la fonction.
- La capture d'écran, l'enregistrement audio, l'accessibilité et les capacités similaires nécessitent aussi l'autorisation Android correspondante, en plus de leur commutateur dans "Pont de capacités Bun".
- Sur Android 17 et versions ultérieures, autorisez les appareils à proximité pour ce plugin dans l'invite "Accès au réseau local" avant de l'activer.

### Questions fréquentes

**Raisons pour lesquelles un appel `host` est refusé dans un script**

La capacité n'est pas activée dans "Pont de capacités Bun", ou la version installée d'AutoJs6 ne la prend pas en charge. Une fois activée, elle s'applique à partir de l'exécution suivante.

**Importation d'autres fichiers d'un projet**

C'est possible. Lorsque le script se trouve dans un projet avec `project.json` ou `package.json`, il peut importer les fichiers du projet par chemins relatifs; un fichier de script isolé est envoyé seul.

**Gestion des erreurs d'exécution**

- Si Bun Runtime n'est pas activé, ouvrez le Centre de plugins dans AutoJs6, autorisez et activez le plugin, puis utilisez l'action Activer si l'hôte la propose.
- Le plugin officiel nécessite Android 13 (API 33) ou une version ultérieure. Il ne fonctionne pas sur Android 9 à 12L; abaisser l'exigence du manifeste ne rend pas le moteur compatible.
- `TIMEOUT`: Le délai d'exécution de Bun a expiré. Raccourcissez la tâche ou ajustez le délai dans la limite autorisée.
- `OUTPUT_LIMIT`: La sortie de Bun a dépassé la limite configurée en octets. Réduisez les sorties stdout et stderr, puis relancez le script.
- `RUNTIME_UNAVAILABLE`: Bun Runtime est indisponible. Vérifiez la compatibilité de l'appareil et réinstallez le plugin si ses fichiers sont incomplets.

Voir [Documentation AutoJs6 > Runtime APIs](https://supermonster003.github.io/AutoJs6-Documentation/#/runtimeApis) pour toutes les capacités du client hôte, et la [page du projet](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime) pour plus d'informations.
