<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <img src="https://bun.sh/logo.svg" alt="Bun Runtime" border="0" width="128" />
  </p>

  <p>Exécute JavaScript et TypeScript avec le moteur Bun indépendant dans un processus Android isolé</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=534BAE&label=License"/></a>
  </p>
</div>

******

### Langues

******

Le fichier README.md actuel prend en charge les langues suivantes:

- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-en.md)
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ar.md)
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-es.md)
- Français [fr] # actuel
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ja.md)
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ru.md)
- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hans.md)
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-TW.md)

******

### Introduction

******

Bun Runtime est un plugin autonome qui ajoute à AutoJs6 un moteur de scripts moderne optionnel: [Bun](https://bun.sh/). Une fois le plugin installé et activé, placer `"bun";` sur la première ligne d'un fichier JavaScript ou TypeScript confie ce fichier à un vrai moteur Bun 1.4.0 au lieu du moteur Rhino intégré, si bien que la syntaxe JavaScript moderne, TypeScript et les API intégrées de Bun comme `fetch` deviennent directement utilisables sur les appareils Android.

Le fonctionnement du plugin est simple: AutoJs6 envoie le contenu du script au plugin, le plugin démarre l'exécutable Android officiel de Bun dans son propre processus isolé, et la sortie ainsi que le résultat final reviennent en temps réel dans la console AutoJs6. C'est du vrai Bun, pas un alias ni une couche d'émulation au-dessus de Rhino ou Node.js. Sous Android 17 ou version ultérieure, autorisez les appareils à proximité avant de permettre ce plugin dans le centre de plugins AutoJs6. Cette autorisation se gère aussi dans les paramètres du plugin. Sans autorisation, le plugin reste désactivé et le démarrage automatique est ignoré sans message. Cette autorisation appartient au plugin et est indépendante de celle de AutoJs6.

******

### Installation et utilisation

******

1. Préparez l'environnement: installez AutoJs6 build 5278 (6.8.0) ou ultérieur sur Android 13 (API 33) ou ultérieur.
2. Installez le plugin: téléchargez et installez l'APK correspondant à l'appareil depuis [Releases](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases). Choisissez `arm64-v8a` pour la plupart des téléphones et tablettes, `x86_64` pour les émulateurs ou appareils x86_64, ou `universal` en cas de doute (un peu plus gros, fonctionne sur les deux).
3. Activez le plugin: ouvrez le centre de plugins AutoJs6 et activez Bun Runtime. Si le plugin fraîchement installé apparaît arrêté, touchez l'action `Activer` proposée par l'hôte.
4. Exécutez un script: placez `"bun";` seul sur la première ligne d'un fichier JavaScript ou TypeScript (guillemets et point-virgule compris), puis exécutez le fichier depuis AutoJs6 comme d'habitude.

> Les fichiers du projet nécessitent un hôte négociant les archives de travail: les scripts sous project.json/package.json peuvent alors utiliser des imports relatifs. Sinon, seul un instantané source est transmis. Les dépendances ne sont jamais installées automatiquement (--no-install).

******

### Démarrage rapide

******

Enregistrez le contenu suivant comme fichier de script et exécutez-le pour confirmer que le moteur Bun a pris en charge l'exécution:

```javascript
"bun";

console.log(`Bun ${Bun.version}`);
console.log(process.platform);
```

Si tout fonctionne, la première ligne de sortie est `Bun 1.4.0` et la seconde est `android`.

Les fichiers TypeScript s'exécutent aussi directement, sans compilation préalable ni configuration supplémentaire:

```typescript
"bun";

type Greeting = { name: string };
const greeting: Greeting = { name: "AutoJs6" };
console.log(`Hello, ${greeting.name} from Bun ${Bun.version}`);
```

D'autres exemples commentés, prêts à copier et à exécuter, sont disponibles dans [samples/](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/tree/master/samples): requêtes réseau, fichiers de l'espace de travail privé, stdout/stderr et types TypeScript. Tous respectent les limites actuelles d'une source unique et de `--no-install`.

******

### Fonctionnalités

******

- Un vrai moteur Bun: les scripts sont exécutés directement par l'exécutable Android officiel de Bun 1.4.0, sans transpilation et sans transfert vers d'autres moteurs AutoJs6.
- TypeScript prêt à l'emploi: les fichiers TS s'exécutent directement sans étape de compilation ni configuration supplémentaire, et la syntaxe JavaScript moderne, la syntaxe ESM dans un fichier unique et les API Bun disponibles dans le build Android épinglé fonctionnent toutes.
- Exécution transparente: la sortie comme `console.log` revient en temps réel dans la console AutoJs6, et le résultat final indique le statut de sortie, la durée et si l'exécution a expiré ou a été annulée.
- Stable et contrôlable: chaque script s'exécute dans un processus isolé du plugin, peut être annulé à tout moment et est terminé automatiquement en cas de timeout, si bien qu'un script défaillant n'entraîne jamais AutoJs6 avec lui.
- Provenance vérifiable du moteur: l'exécutable Bun embarqué correspond octet par octet à la version officielle, et son tag, commit, taille, SHA-256 et propriétés ELF sont vérifiés au build et en CI.
- Livraison entièrement localisée: métadonnées du plugin, instructions du centre de plugins, README et changelog couvrent 10 langues, tous générés depuis un même jeu de sources validé.
- Conversions OpenCC et API courantes d'image via le client hôte, avec lecture des pixels, encodage, transformations, recherche de couleurs et libération des images par exécution; accès aux fichiers de l'hôte soumis à une autorisation séparée désactivée par défaut.
- Bun propose la capture écran avec autorisation distincte, consentement Android, nettoyage après expiration/annulation et nouvelle demande.
- Bun screenRecorder produit des MP4 H.264 avec audio AAC du microphone, des applications ou mixé et captures pendant la vidéo, avec autorisations audio distinctes et nettoyage après annulation.
- API Bun pour accessibilité, applications et presse-papiers alignées sur Node.js, avec autorisations distinctes et applications empaquetées.
- API Bun de fichiers et de stockage persistant, avec autorisations distinctes et stockage partagé avec Node.js.
- API hôtes database/sqlite pour Bun et les Workers Node.js, avec requêtes paramétrées, transactions et persistance.
- Mesures et abonnements aux capteurs pour Bun et les Workers Node.js, avec annulation et libération automatique des écouteurs.
- Shell hôte avec flux, autorisation Shizuku et nettoyage des processus pour Bun, Node.js et les Workers.

******

### Limites actuelles

******

- Les fichiers du projet nécessitent un hôte négociant les archives de travail: les scripts sous project.json/package.json peuvent alors utiliser des imports relatifs. Sinon, seul un instantané source est transmis. Les dépendances ne sont jamais installées automatiquement (--no-install).
- Les variables globales Rhino ne sont pas injectées. Utilisez le SDK explicite pour les API documentées de texte, image, capture, UI/Compose, WebView et automatisation. Les API non répertoriées et les objets Java arbitraires ne sont pas pris en charge.
- Pas de pont Java: les scripts Bun ne peuvent pas accéder directement aux classes ou objets Java du processus AutoJs6.
- Pas de promesse de toolchain Bun complet: `bunx`, la production d'exécutables sur l'appareil, la compilation C au runtime et les addons natifs arbitraires restent hors périmètre.
- Pas un sandbox de sécurité: un script Bun s'exécute comme code de confiance dans le processus du plugin et peut utiliser les permissions accordées au plugin, donc n'exécutez que des scripts fiables.

******

### FAQ

******

#### Pourquoi les fonctions AutoJs6 comme `click()` et `toast()` sont-elles indisponibles dans les scripts Bun?

Importez `process.env.AUTOJS6_HOST_CLIENT_MODULE` et attendez `createHostClient()`. Le build hôte 5572 avec Bun Runtime 0.3.0 fournit `host.app`, `host.accessibility` et `host.clipboard`. Activez leurs autorisations distinctes dans le centre de plugins; les gestes exigent aussi `accessibility.gesture`. Les projets empaquetés déclarent les mêmes autorisations. Les règles Android sur le service accessibilité et le presse-papiers au premier plan restent applicables. Voir [Host API](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/host-api.md). API Bun de fichiers et de stockage persistant, avec autorisations distinctes et stockage partagé avec Node.js. (`host.files`, `host.storage`, `host.storages`; `files.control`, `storage.control`.)

#### Puis-je utiliser des paquets npm?

Pas en les installant sur l'appareil. Le plugin s'exécute toujours avec `--no-install` et ne télécharge jamais de dépendances. Si une bibliothèque tierce est vraiment nécessaire, regroupez d'abord le script et ses dépendances JS pures en un seul fichier sur un ordinateur, par exemple avec `bun build`, puis exécutez ce fichier sur l'appareil; les paquets reposant sur des addons natifs ne peuvent pas être utilisés ainsi.

#### Un script peut-il faire un `import` d'autres fichiers du projet?

Les fichiers du projet nécessitent un hôte négociant les archives de travail: les scripts sous project.json/package.json peuvent alors utiliser des imports relatifs. Sinon, seul un instantané source est transmis. Les dépendances ne sont jamais installées automatiquement (--no-install).

#### Pourquoi Android 13 est-il le minimum?

Bun invoque l'appel système Linux `close_range` (syscall 436), que la liste d'autorisation seccomp des applications sur Android 12L et antérieurs n'inclut pas, si bien que le processus Bun est tué par `SIGSYS` (reproduit sur un appareil réel API 31). Android 13 autorise cet appel, et les tests sur appareils réels API 33 et API 35 ont réussi. Prendre en charge des versions plus anciennes nécessite de patcher Bun; voir la feuille de route pour l'avancement.

#### Que se passe-t-il quand un script expire ou imprime trop?

Une exécution est limitée à 60 seconds par défaut; en cas de timeout, le processus Bun est terminé et le résultat est marqué comme expiré. Quand la sortie combinée stdout et stderr dépasse 8 MiB, l'exécution se termine par une erreur de limite de sortie au lieu d'être tronquée silencieusement. Dans les deux cas, découpez la tâche ou réduisez la quantité de sortie.

#### Les appareils à pages de 16 KB sont-ils pris en charge?

16 KB: les contrôles d'alignement ELF et APK passent. Sur Samsung SM-A566B (Android 16 / API 36, PAGE_SIZE=16384), l'APK de développement v0.2.1 arm64 uniquement avec Bun officiel a réussi les 8 tests Binder deux fois sans traduction. Le résultat ARM64 précédent sur AVD x86_64 reste limité à la traduction; x86_64 natif s'interrompt avec le code 134 même sur un script minimal. Cette preuve concerne ce développement et cet appareil, pas un APK de Release publié ni une prise en charge générale de 16 KB.

#### Quel APK dois-je installer?

La plupart des téléphones et tablettes utilisent `arm64-v8a`. Utilisez `x86_64` baseline pour les émulateurs ou appareils x86_64. En cas de doute, installez `universal`, qui contient les deux ABI; un peu plus gros, mais le choix le plus sûr.

#### Où trouver de l'aide pour les problèmes d'installation et d'exécution?

Consultez le [guide de dépannage (en chinois)](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/troubleshooting.md) pour un script minimal, les vérifications d'activation, Android, ABI, taille de page, délai, sortie et imports, ainsi que les informations à joindre à un rapport de problème.

******

### Compatibilité

******

- Moteur: Bun officiel 1.4.0, tag `bun-v1.4.0`, revision `1.4.0+34cbb9a40`, commit [`34cbb9a40b4bd1bd767d134a7065e66c2432a676`](https://github.com/oven-sh/bun/commit/34cbb9a40b4bd1bd767d134a7065e66c2432a676).
- Système: Android 13 (API 33) ou ultérieur, avec des exécutables officiels 64 bits pour `arm64-v8a` et `x86_64` baseline. Android 9 à 12L (API 28 à 32) ne sont pas encore pris en charge; la FAQ ci-dessus en explique la raison. Les tests sur appareils réels API 33 et API 35 ont réussi.
- Hôte: AutoJs6 build 5278 ou ultérieur, avec le contrat Bun runtime version 1.
- Bornes par exécution: source jusqu'à 16 MiB, sortie combinée stdout et stderr jusqu'à 8 MiB et timeout par défaut de 60 seconds.
- Paquets: les APK mono-ABI gardent l'installation plus légère, tandis que l'APK `universal`, plus gros, contient les deux ABI pris en charge.
- Preuves de test: la [matrice de compatibilité générée (en chinois)](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/compatibility/MATRIX.md) répertorie les appareils, niveaux API, ABI, tailles de page et résultats de chaque suite enregistrée. Les exécutions officielles, expérimentales, traduites et échouées gardent leur propre portée; ces rapports ne modifient pas la prise en charge publiée.

******

### Permissions et intégrité

******

- Un superviseur distinct, verrouillé et en lecture seule gère les délais, annulations et limites de sortie, même si le script ignore SIGTERM. Il récupère le processus Bun direct; ce n'est ni un bac à sable ni un gestionnaire de tous les descendants détachés.
- Les composants exportés d'activation (Wake), info et runtime sont protégés par `org.autojs.permission.PLUGIN`, et AutoJs6 effectue toujours ses contrôles habituels d'autorisation des plugins.
- L'instantané du script est placé dans un répertoire privé propre à chaque exécution, et l'exécutable Bun démarre depuis le répertoire de bibliothèques natives Android en lecture seule au lieu d'être copié vers un stockage inscriptible.
- Le lock du dépôt consigne à la fois les archives officielles et les binaires empaquetés dans l'APK; la CI refuse toute dérive de taille, SHA-256 ou propriétés ELF avant le build.
- Le plugin déclare l'accès Internet car des scripts Bun de confiance peuvent utiliser des API réseau comme `fetch`. Le plugin n'est pas un sandbox; n'exécutez que des scripts fiables.

******

### Erreurs d'exécution et dépannage

******

Les messages suivent le réglage de langue Android du plugin. Les détails du diagnostic de bas niveau et la sortie de Bun peuvent rester en anglais.

- Si Bun Runtime n'est pas activé, ouvrez le Centre de plugins dans AutoJs6, autorisez et activez le plugin, puis utilisez l'action Activer si l'hôte la propose.
- Le plugin officiel nécessite Android 13 (API 33) ou une version ultérieure. Il ne fonctionne pas sur Android 9 à 12L; abaisser l'exigence du manifeste ne rend pas le moteur compatible.
- `TIMEOUT`: Le délai d'exécution de Bun a expiré. Raccourcissez la tâche ou ajustez le délai dans la limite autorisée.
- `OUTPUT_LIMIT`: La sortie de Bun a dépassé la limite configurée en octets. Réduisez les sorties stdout et stderr, puis relancez le script.
- `RUNTIME_UNAVAILABLE`: Bun Runtime est indisponible. Vérifiez la compatibilité de l'appareil et réinstallez le plugin si ses fichiers sont incomplets.

******

### Interface du plugin

******

Cette section s'adresse aux développeurs de l'hôte AutoJs6 et de plugins; les utilisateurs ordinaires peuvent la passer. Les identifiants et limites stables sont:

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

`BunRuntimeService` est découvert par l'action `org.autojs.plugin.bun.RUNTIME` et la catégorie `bun`. Il reçoit la source via `ParcelFileDescriptor` et un ID d'exécution dans la requête, puis lance `bun run --no-install <source>` tant que l'appel synchrone `runScript` reste actif. Stdout et stderr sont envoyés uniquement sous forme de fragments bornés par le callback oneway. Le Bundle terminal renvoyé et l'événement `finished` contiennent des champs de statut et un résumé diagnostic, jamais les streams complets, afin de garder chaque transaction Binder sous sa limite. Le service prend en charge l'annulation explicite et le préchauffage et tourne dans `:bun_runtime`.

16 KB: les contrôles d'alignement ELF et APK passent. Sur Samsung SM-A566B (Android 16 / API 36, PAGE_SIZE=16384), l'APK de développement v0.2.1 arm64 uniquement avec Bun officiel a réussi les 8 tests Binder deux fois sans traduction. Le résultat ARM64 précédent sur AVD x86_64 reste limité à la traduction; x86_64 natif s'interrompt avec le code 134 même sur un script minimal. Cette preuve concerne ce développement et cet appareil, pas un APK de Release publié ni une prise en charge générale de 16 KB.

******

### Feuille de route

******

La feuille de route répond à deux questions: ce qui fonctionne maintenant et ce qui vient ensuite. Les éléments cochés décrivent le comportement réel de la version actuelle; les éléments non cochés (projets multifichiers, pont de capacités AutoJs6, prise en charge élargie des versions Android, mises à niveau de Bun, etc.) sont des plans, pas des promesses de prise en charge actuelle.

- [Voir ROADMAP.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/ROADMAP.md)

******

### Historique des versions

******

#### v0.23.0

_2026/12/05_

- `Fonctionnalité` host.camera correspond au module camera des scripts AutoJs6 (nécessite 3-Prism Camera 1.0.0 ou ultérieur et AutoJs6 6.8.1 ou ultérieur): liste des objectifs, prise de photos, ouverture d'une session pour analyser les images une à une et contrôler le flash, le zoom, l'exposition et la mise au point, avec résultats sous forme de Promise; chaque image est recyclée automatiquement à la fin de son rappel, et quand un script prend du retard, les nouvelles images remplacent les anciennes et sont comptées comme abandonnées; seule la nouvelle autorisation camera.control est nécessaire: l'analyse des images et les photos ne demandent aucune autorisation d'image (les photos sont recyclées avec host.camera.recycle); samples/camera-frames.bun.js montre l'analyse image par image et la prise de photo
- `Fonctionnalité` À la fermeture d'une session caméra, l'événement close indique la raison (script, host, pluginUi, cameraDisconnected, policy, error); quand l'utilisateur reprend la caméra dans l'interface de 3-Prism Camera (pluginUi), l'exécution en cours se termine, comme dans les scripts AutoJs6
- `Fonctionnalité` host.video / host.audio correspondent aux modules video / audio des scripts AutoJs6 (nécessite AutoJs6 6.8.1 ou ultérieur; les traitements comme le découpage et la conversion nécessitent aussi 3-Slate Studio): l'enregistrement de l'écran et du son, les informations média, le découpage, la concaténation, le changement de vitesse, le transcodage, l'extraction d'images, la conversion en GIF, le mixage, les sous-titres et les autres méthodes, ainsi que leurs formes Async, renvoient des Promise; onProgress dans les options reçoit la progression, et onStop s'exécute à la fin d'un enregistrement; la nouvelle autorisation mediastudio.control est nécessaire, l'enregistrement de l'écran nécessite aussi les autorisations screen.capture et screen.record, l'enregistrement du son du micro (audio.record compris) nécessite aussi l'autorisation screen.record.microphone, et celui du son en lecture nécessite aussi les autorisations screen.capture et screen.record.playback
- `Fonctionnalité` host.speech.prepare / prepareAsync / release et host.speech.resident correspondent au module speech des scripts AutoJs6 (nécessite AutoJs6 6.8.1 ou ultérieur et une version de 3-Macaw Speech qui prend en charge le chargement anticipé et le mot de réveil permanent): prepare charge les moteurs vocaux à l'avance, avec keepLoaded ils restent chargés après la fin du script, et release rend les moteurs gardés; host.speech.resident lit et écrit les mots de réveil permanents et leurs actions, active ou désactive le réveil permanent et reçoit les détections avec on('hit'); l'autorisation speech.control existante suffit, tous les résultats sont des Promise, et quand le plugin ou AutoJs6 ne les prend pas en charge, les appels sont rejetés avec FEATURE_UNAVAILABLE et host.speech.resident.enabled vaut false
- `Fonctionnalité` host.pdf correspond au module pdf des scripts AutoJs6 (nécessite 3-Paper PDF 1.0.0 ou ultérieur et AutoJs6 6.8.1 ou ultérieur): la lecture des informations, du texte, du sommaire et des images, la recherche, le rendu des pages en images, la fusion (displayNames dans les options fixe le titre de chaque fichier dans le sommaire), le fractionnement, l'extraction, la suppression, la réorganisation et la rotation des pages, la création de PDF à partir d'images, de texte ou de HTML, le chiffrement et le déchiffrement, l'ouverture de documents et de la visionneuse et les autres méthodes, ainsi que leurs formes Async, renvoient des Promise que cancel(), un signal (AbortSignal) ou timeoutMs (millisecondes) dans les options peut annuler (avec signal et timeoutMs, le premier arrivé l'emporte), et onProgress dans les options reçoit la progression; text renvoie {texts, pages, sources}, le tableau du sommaire renvoyé par outline porte aussi truncated, à true quand le sommaire était trop grand et que seul son début a été renvoyé, et render écrit un fichier PNG par défaut ou renvoie du Base64 quand encoding vaut 'base64', et les résultats des écritures de fichiers portent, à côté de warnings (notes en anglais), warningCodes, un code fixe par note qui permet d'afficher son propre texte selon le code (requiert 3-Paper PDF 1.1.0, null avec les versions antérieures); la nouvelle autorisation pdf.control est nécessaire, et la reconnaissance des pages par OCR nécessite aussi l'autorisation ocr.control
- `Fonctionnalité` host.pdf gagne les méthodes des scripts AutoJs6 pour lire et remplir les formulaires (forms, fillForm), ajouter un filigrane (watermark), des en-têtes, pieds de page et numéros de page (stamp), ajouter une couche de texte (addTextLayer), compresser (compress), modifier les informations du document (setInfo) et le sommaire (setOutline) et créer des PDF consultables (makeSearchable), ainsi que leurs formes Async, aussi sur les documents ouverts (nécessite 3-Paper PDF 1.1.0 ou ultérieur; avec 1.0.0 elles sont rejetées avec UNSUPPORTED et une invitation à mettre à jour); elles utilisent l'autorisation pdf.control, et makeSearchable nécessite aussi l'autorisation ocr.control; les champs nommés signal ou timeoutMs dans les values de fillForm sont remplis comme champs du formulaire, pas pris comme options d'annulation
- `Fonctionnalité` Les arguments de host.pdf de plus de 32 KiB parviennent automatiquement à AutoJs6 par un fichier temporaire privé du plugin, ce qui permet de réécrire un long sommaire ou de générer un PDF à partir d'un long texte; les arguments vont jusqu'à environ 16 MiB et au-delà l'appel échoue avec une erreur indiquant la limite (nécessite AutoJs6 6.8.1 ou ultérieur)
- `Fonctionnalité` host.xlsx correspond au module xlsx des scripts AutoJs6 (nécessite 3-Tally Sheet 1.0.0 ou ultérieur et AutoJs6 6.8.1 ou ultérieur): la lecture et l'écriture de feuilles xlsx, xls, csv et tsv, l'ajout de lignes, la conversion de formats, la fusion, le fractionnement et la suppression des doublons, le chiffrement et le déchiffrement, l'ouverture de classeurs pour modifier les cellules, les styles, les cellules fusionnées, les mises en forme conditionnelles et la validation des données, l'écriture en flux de grandes feuilles, l'ouverture de la visionneuse de feuilles et les autres méthodes, ainsi que leurs formes Async, renvoient des Promise que cancel() peut annuler, et onProgress dans les options reçoit la progression; sheet.eachRow appelle une fonction pour chaque bloc de lignes ou lit les blocs avec for await, et les dates se lisent et s'écrivent en Date; la nouvelle autorisation xlsx.control est nécessaire et couvre la lecture, l'écriture de fichiers et la visionneuse
- `Fonctionnalité` Les feuilles de host.xlsx ont les propriétés dynamiques index, rows, cols et dimension des scripts AutoJs6, chaque lecture renvoyant une Promise de la valeur actuelle; les sessions de la visionneuse de feuilles ont les mêmes membres d'événements que dans les scripts AutoJs6 (emit, emitSticky, prependListener, listeners, setMaxListeners, etc.); lors de l'écriture en flux, les appels non attendus s'exécutent quand même dans l'ordre du script, et après l'échec d'un envoi ou son annulation par cancel(), seules les lignes que le plugin n'a pas encore acceptées sont renvoyées, sans écrire deux fois une même ligne
- `Fonctionnalité` host.xlsx gagne les méthodes des scripts AutoJs6 pour remplir des modèles (fill), convertir des feuilles en images (renderImage, aussi sur les feuilles ouvertes), ajouter, lire, modifier et supprimer les graphiques d'une feuille (addChart, charts, updateChart, removeChart) et ajouter des graphiques pendant l'écriture en flux (writer.addChart), ainsi que leurs formes Async (nécessite 3-Tally Sheet 1.1.0 ou ultérieur; avec 1.0.x elles sont rejetées avec UNSUPPORTED et une invitation à mettre à jour); sans chemin de sortie, renderImage renvoie une image comme celles de host.images, à libérer avec host.images.recycle; ces méthodes ne demandent elles aussi que l'autorisation xlsx.control; avec 3-Tally Sheet 1.1.0, les feuilles de calcul ods peuvent aussi être lues et écrites (sauf en écriture en flux)
- `Fonctionnalité` XlsxError de host.xlsx porte les propriétés cause, sheet et ref lorsqu'elles sont connues, comme dans les scripts AutoJs6; quand renderImage est rejeté avec LIMIT_EXCEEDED parce qu'il dépasse les limites d'une seule image, la propriété maxScale indique la plus grande échelle (scale) qui tient
- `Fonctionnalité` Option format de la méthode host.xlsx.fill, pour choisir le format de sortie (xlsx, xlsm, xls ou ods), prioritaire sur l'extension du chemin de sortie
- `Amélioration` La récupération et le recyclage des images d'analyse caméra ne comptent pas dans la limite de 1024 appels à l'hôte par exécution, de sorte que les longues analyses ne sont pas interrompues pour cette raison
- `Amélioration` Les appels qui suivent la progression et les résultats pendant un enregistrement ou un traitement ne comptent pas dans la limite de 1024 appels à l'hôte par exécution, de sorte que les longs enregistrements ou traitements ne sont pas interrompus pour cette raison
- `Amélioration` Les déclarations TypeScript de host.video / host.audio (générées à partir de celles du plugin Node.js) suivent les options de 3-Slate Studio point par point: les options et résultats de chaque méthode et les champs d'une timeline compose ont des types exacts, que l'éditeur peut suggérer et vérifier; les formes que le plugin n'accepte pas (le format webp de frames, height dans frame / thumbnail, une chaîne dither dans toGif) disparaissent des déclarations, et flip accepte both; sans taille, host.video.record prend une taille par défaut adaptée aux encodeurs H.264 de l'appareil
- `Amélioration` La déclaration TypeScript de host.images.getScreenCaptureOptions comprend désormais les propriétés shared et participants (nécessite AutoJs6 6.8.1 ou ultérieur), qui indiquent si cette exécution partage sa session de capture d'écran avec d'autres scripts, exécutions ou pages web et combien de participants la session compte actuellement
- `Amélioration` Les déclarations TypeScript de host.speech (générées à partir de celles du plugin Node.js) intègrent les nouvelles options et les nouveaux champs de 3-Macaw Speech 1.7.0 (nécessite AutoJs6 6.8.1 ou ultérieur): l'option timestamps de la reconnaissance, de listen et du thenListen de wake avec les mots horodatés (words) des résultats, l'autoYield de wake (céder le micro pendant qu'une autre application enregistre), l'autoYield de host.speech.resident.set et les paused / autoYield que renvoie get, le code d'erreur MICROPHONE_BUSY et les noms de fonctionnalité speechTimestamps, speechPause et speechAutoYield; mettre en pause et reprendre l'activation n'est proposé que dans les scripts AutoJs6, host.speech n'a pas ces membres
- `Amélioration` Dans les applications empaquetées avec AutoJs6 6.8.1 ou ultérieur, host.gallery, host.camera, host.terminal, host.installer, host.plugins.tools et host.yolo ne sont pas disponibles (ces modules ne sont fournis que dans AutoJs6) et se comportent comme dans les scripts AutoJs6: isAvailable renvoie false, terminal.state renvoie 'unavailable', installer.status renvoie {available: false, reason}, installer.authorizer.available et plugins.tools.list / providers renvoient un tableau vide, et les autres méthodes sont rejetées avec PACKAGED_APP_UNAVAILABLE, que le plugin correspondant soit installé ou non sur l'appareil
- `Amélioration` Dans les applications empaquetées avec AutoJs6 6.8.1 ou ultérieur, host.video / host.audio ne peuvent qu'enregistrer et host.files.batchRename ne garde que ses membres d'historique (le traitement et le renommage nécessitent des plugins utilisés uniquement dans AutoJs6), et ils se comportent comme dans les scripts AutoJs6: isAvailable de video / audio renvoie false et cancelAll renvoie 0, batchRename.isAvailable renvoie false, history renvoie un tableau vide, deleteHistory renvoie false, clearHistory renvoie 0, undo est rejeté avec UNDO_UNAVAILABLE, et les autres méthodes sont rejetées avec PACKAGED_APP_UNAVAILABLE, que le plugin correspondant soit installé ou non sur l'appareil
- `Amélioration` Réécriture des instructions affichées dans le Centre des plugins en cinq parties: prise en main, fonctionnalités principales, utilisation dans les scripts, prérequis et questions fréquentes
- `Amélioration` Les liens vers la documentation d'AutoJs6 dans les instructions du Centre des plugins, le README et les commentaires des déclarations TypeScript (host-client.d.mts) pointent désormais vers GitHub Pages (supermonster003.github.io/AutoJs6-Documentation)

#### v0.22.0

_2026/11/01_

- `Fonctionnalité` Bun.file et node:fs peuvent lire et écrire le stockage partagé (comme /sdcard): le plugin déclare désormais "Accès à tous les fichiers", à activer dans les paramètres système; si un script signale EACCES / EPERM pour ce stockage, AutoJs6 affiche une invite permettant d'ouvrir ces paramètres, au plus une fois par exécution, sans modifier l'erreur
- `Fonctionnalité` Les fonctions host util, species, s13n, cvt, fmt, jsox, pinyin et les fonctions globales de données correspondent aux scripts AutoJs6
- `Fonctionnalité` Les membres host colors / Color, files, zip, mime, l'enregistreur de temps, storages et mediainfo correspondent aux scripts AutoJs6; fonctions globales open, Color, axios, dayjs, pangu, cheerio et i18n
- `Fonctionnalité` Les modules host app, shell, shizuku et ShellProcess correspondent aux scripts AutoJs6 et renvoient les résultats sous forme de Promise
- `Fonctionnalité` Les membres host autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build et les extensions de notifications correspondent aux scripts AutoJs6; host.global.install() installe les fonctions système globales et R dans globalThis
- `Fonctionnalité` Les membres host device, sensors et media correspondent aux scripts AutoJs6
- `Fonctionnalité` Les membres host ui, floaty, web, compose, terminal, toast et console correspondent aux scripts AutoJs6, avec affichage des interfaces dans AutoJs6; les nouvelles autorisations terminal.control, floaty.control, floaty.raw et floaty.touch sont nécessaires
- `Fonctionnalité` Les membres host automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector et les écouteurs de touches/toucher de events correspondent aux scripts AutoJs6; les nouvelles autorisations accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control et yolo.control sont nécessaires
- `Fonctionnalité` Les membres host colors.theme, gallery (nécessite 3-Maple Image), files.batchRename (nécessite Batch Rename), speech.speaker, speech.diarize, speech.detectLanguage et speech.tag; les nouvelles autorisations theme.control, gallery.control et batchrename.control sont nécessaires et désactivées par défaut; les applications empaquetées avec une signature indépendante ne peuvent appeler ni 3-Maple Image ni Batch Rename
- `Fonctionnalité` Les objets Flow proposent await() et sync(timeout), qui renvoient des Promise et s'utilisent avec await chain.sync(); dépasser timeout (millisecondes) provoque un rejet TIMEOUT tandis que le flux continue, comme dans les scripts AutoJs6
- `Correctif` Un waitFor de session terminal immédiatement suivi de write pouvait manquer une sortie renvoyée très rapidement et expirer
- `Correctif` Appeler web.cancelFileChooser() juste après chooseFiles() pouvait laisser le sélecteur de fichiers ouvert
- `Correctif` Les chemins relatifs de files.open, files.toFile et zip n'étaient pas résolus depuis le dossier du script, empêchant de trouver les fichiers voisins
- `Correctif` shell.exec pouvait parfois échouer avec ERR_STREAM_DESTROYED pour les commandes terminées très rapidement
- `Correctif` WIDTH / HEIGHT et la mise à l'échelle setScreenMetrics n'utilisaient pas toutes les dimensions de l'écran
- `Amélioration` Nombre maximal d'autorisations de l'hôte par requête porté de 64 à 128
- `Amélioration` Les résultats ocr incluent un objet extras en lecture seule, et les déclarations d'options incluent useOpenCL, mergeLine et d'autres options de reconnaissance
- `Amélioration` Les déclarations de host.speech.models.list incluent updateAvailable et latestVersionCode pour détecter une nouvelle version des modèles installés (nécessite 3-Macaw Speech 1.4.0 ou ultérieur)

#### v0.21.0

_2026/10/22_

- `Fonctionnalité` Contrôle des tâches ai.agent, événements et contexte/résultats des scripts enregistrés pour Node.js, Bun et Workers, avec autorisation explicite des applications empaquetées

##### Pour plus d'historique

- [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/app/src/main/assets/doc/CHANGELOG-fr.md)

******

### Build et vérification

******

Git LFS doit matérialiser les deux binaires épinglés avant la vérification ou le packaging Gradle. Les contrôles locaux standard sont indiqués ci-dessous. JDK 17 ou ultérieur, Node.js et Android SDK 36 sont requis.

```powershell
node tools\bun-runtime\verify-runtime.mjs
node --test tools\bun-runtime\release\release-asset-common.test.mjs
py .python\generate_markdown.py --check
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug :app:assembleDebugAndroidTest :app:lintDebug
```

******

### Localisation et génération des documents

******

Modifiez les JSON et les templates Markdown, puis exécutez `py .python/generate_markdown.py`. Ne modifiez pas à la main les README, changelog ou instructions générés. `--check` valide sans écriture la structure des langues, la version, les ressources, les artefacts orphelins et la dérive des fichiers générés.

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

### Licence

******

Le code du plugin est sous [Mozilla Public License 2.0](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE). L'exécutable officiel de Bun contient le code Bun sous MIT, JavaScriptCore et WebKit liés statiquement sous LGPL-2, ainsi que d'autres composants sous leurs propres licences. Les Releases concernés publient un avis public de licence/relinking et les assets de sources correspondantes séparément des APK dans le même Release, avec un manifest lisible par machine et SHA256SUMS contrôlés par des vérifications techniques automatisées. Consultez [Third-Party Notices](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md) et le [LICENSE.md](https://github.com/oven-sh/bun/blob/bun-v1.4.0/LICENSE.md) épinglé de Bun.

******

### Liens

******

- Projet AutoJs6: https://github.com/SuperMonster003/AutoJs6
- Site officiel de Bun: https://bun.sh/
- Version Bun épinglée: https://github.com/oven-sh/bun/releases/tag/bun-v1.4.0
- Mentions de tiers: https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/16kb.md)
