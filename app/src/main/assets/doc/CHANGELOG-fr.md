******

### Historique des versions

******

# v0.23.0

###### 2026/12/03

* `Fonctionnalité` host.camera correspond au module camera des scripts AutoJs6 (nécessite 3-Prism Camera 1.0.0 ou ultérieur et AutoJs6 6.8.1 ou ultérieur): liste des objectifs, prise de photos, ouverture d'une session pour analyser les images une à une et contrôler le flash, le zoom, l'exposition et la mise au point, avec résultats sous forme de Promise; chaque image est recyclée automatiquement à la fin de son rappel, et quand un script prend du retard, les nouvelles images remplacent les anciennes et sont comptées comme abandonnées; seule la nouvelle autorisation camera.control est nécessaire: l'analyse des images et les photos ne demandent aucune autorisation d'image (les photos sont recyclées avec host.camera.recycle); samples/camera-frames.bun.js montre l'analyse image par image et la prise de photo
* `Fonctionnalité` À la fermeture d'une session caméra, l'événement close indique la raison (script, host, pluginUi, cameraDisconnected, policy, error); quand l'utilisateur reprend la caméra dans l'interface de 3-Prism Camera (pluginUi), l'exécution en cours se termine, comme dans les scripts AutoJs6
* `Fonctionnalité` host.video / host.audio correspondent aux modules video / audio des scripts AutoJs6 (nécessite AutoJs6 6.8.1 ou ultérieur; les traitements comme le découpage et la conversion nécessitent aussi 3-Slate Studio): l'enregistrement de l'écran et du son, les informations média, le découpage, la concaténation, le changement de vitesse, le transcodage, l'extraction d'images, la conversion en GIF, le mixage, les sous-titres et les autres méthodes, ainsi que leurs formes Async, renvoient des Promise; onProgress dans les options reçoit la progression, et onStop s'exécute à la fin d'un enregistrement; la nouvelle autorisation mediastudio.control est nécessaire, l'enregistrement de l'écran nécessite aussi les autorisations screen.capture et screen.record, l'enregistrement du son du micro (audio.record compris) nécessite aussi l'autorisation screen.record.microphone, et celui du son en lecture nécessite aussi les autorisations screen.capture et screen.record.playback
* `Fonctionnalité` host.speech.prepare / prepareAsync / release et host.speech.resident correspondent au module speech des scripts AutoJs6 (nécessite AutoJs6 6.8.1 ou ultérieur et une version de 3-Macaw Speech qui prend en charge le chargement anticipé et le mot de réveil permanent): prepare charge les moteurs vocaux à l'avance, avec keepLoaded ils restent chargés après la fin du script, et release rend les moteurs gardés; host.speech.resident lit et écrit les mots de réveil permanents et leurs actions, active ou désactive le réveil permanent et reçoit les détections avec on('hit'); l'autorisation speech.control existante suffit, tous les résultats sont des Promise, et quand le plugin ou AutoJs6 ne les prend pas en charge, les appels sont rejetés avec FEATURE_UNAVAILABLE et host.speech.resident.enabled vaut false
* `Fonctionnalité` host.pdf correspond au module pdf des scripts AutoJs6 (nécessite 3-Paper PDF 1.0.0 ou ultérieur et AutoJs6 6.8.1 ou ultérieur): la lecture des informations, du texte, du sommaire et des images, la recherche, le rendu des pages en images, la fusion (displayNames dans les options fixe le titre de chaque fichier dans le sommaire), le fractionnement, l'extraction, la suppression, la réorganisation et la rotation des pages, la création de PDF à partir d'images, de texte ou de HTML, le chiffrement et le déchiffrement, l'ouverture de documents et de la visionneuse et les autres méthodes, ainsi que leurs formes Async, renvoient des Promise que cancel(), un signal (AbortSignal) ou timeoutMs (millisecondes) dans les options peut annuler (avec signal et timeoutMs, le premier arrivé l'emporte), et onProgress dans les options reçoit la progression; text renvoie {texts, pages, sources}, le tableau du sommaire renvoyé par outline porte aussi truncated, à true quand le sommaire était trop grand et que seul son début a été renvoyé, et render écrit un fichier PNG par défaut ou renvoie du Base64 quand encoding vaut 'base64', et les résultats des écritures de fichiers portent, à côté de warnings (notes en anglais), warningCodes, un code fixe par note qui permet d'afficher son propre texte selon le code (requiert 3-Paper PDF 1.1.0, null avec les versions antérieures); la nouvelle autorisation pdf.control est nécessaire, et la reconnaissance des pages par OCR nécessite aussi l'autorisation ocr.control
* `Fonctionnalité` host.pdf gagne les méthodes des scripts AutoJs6 pour lire et remplir les formulaires (forms, fillForm), ajouter un filigrane (watermark), des en-têtes, pieds de page et numéros de page (stamp), ajouter une couche de texte (addTextLayer), compresser (compress), modifier les informations du document (setInfo) et le sommaire (setOutline) et créer des PDF consultables (makeSearchable), ainsi que leurs formes Async, aussi sur les documents ouverts (nécessite 3-Paper PDF 1.1.0 ou ultérieur; avec 1.0.0 elles sont rejetées avec UNSUPPORTED et une invitation à mettre à jour); elles utilisent l'autorisation pdf.control, et makeSearchable nécessite aussi l'autorisation ocr.control; les champs nommés signal ou timeoutMs dans les values de fillForm sont remplis comme champs du formulaire, pas pris comme options d'annulation
* `Fonctionnalité` Les arguments de host.pdf de plus de 32 KiB parviennent automatiquement à AutoJs6 par un fichier temporaire privé du plugin, ce qui permet de réécrire un long sommaire ou de générer un PDF à partir d'un long texte; les arguments vont jusqu'à environ 16 MiB et au-delà l'appel échoue avec une erreur indiquant la limite (nécessite AutoJs6 6.8.1 ou ultérieur)
* `Fonctionnalité` host.xlsx correspond au module xlsx des scripts AutoJs6 (nécessite 3-Tally Sheet 1.0.0 ou ultérieur et AutoJs6 6.8.1 ou ultérieur): la lecture et l'écriture de feuilles xlsx, xls, csv et tsv, l'ajout de lignes, la conversion de formats, la fusion, le fractionnement et la suppression des doublons, le chiffrement et le déchiffrement, l'ouverture de classeurs pour modifier les cellules, les styles, les cellules fusionnées, les mises en forme conditionnelles et la validation des données, l'écriture en flux de grandes feuilles, l'ouverture de la visionneuse de feuilles et les autres méthodes, ainsi que leurs formes Async, renvoient des Promise que cancel() peut annuler, et onProgress dans les options reçoit la progression; sheet.eachRow appelle une fonction pour chaque bloc de lignes ou lit les blocs avec for await, et les dates se lisent et s'écrivent en Date; la nouvelle autorisation xlsx.control est nécessaire et couvre la lecture, l'écriture de fichiers et la visionneuse
* `Fonctionnalité` Les feuilles de host.xlsx ont les propriétés dynamiques index, rows, cols et dimension des scripts AutoJs6, chaque lecture renvoyant une Promise de la valeur actuelle; les sessions de la visionneuse de feuilles ont les mêmes membres d'événements que dans les scripts AutoJs6 (emit, emitSticky, prependListener, listeners, setMaxListeners, etc.); lors de l'écriture en flux, les appels non attendus s'exécutent quand même dans l'ordre du script, et après l'échec d'un envoi ou son annulation par cancel(), seules les lignes que le plugin n'a pas encore acceptées sont renvoyées, sans écrire deux fois une même ligne
* `Fonctionnalité` host.xlsx gagne les méthodes des scripts AutoJs6 pour remplir des modèles (fill), convertir des feuilles en images (renderImage, aussi sur les feuilles ouvertes), ajouter, lire, modifier et supprimer les graphiques d'une feuille (addChart, charts, updateChart, removeChart) et ajouter des graphiques pendant l'écriture en flux (writer.addChart), ainsi que leurs formes Async (nécessite 3-Tally Sheet 1.1.0 ou ultérieur; avec 1.0.x elles sont rejetées avec UNSUPPORTED et une invitation à mettre à jour); sans chemin de sortie, renderImage renvoie une image comme celles de host.images, à libérer avec host.images.recycle; ces méthodes ne demandent elles aussi que l'autorisation xlsx.control; avec 3-Tally Sheet 1.1.0, les feuilles de calcul ods peuvent aussi être lues et écrites (sauf en écriture en flux)
* `Fonctionnalité` XlsxError de host.xlsx porte les propriétés cause, sheet et ref lorsqu'elles sont connues, comme dans les scripts AutoJs6; quand renderImage est rejeté avec LIMIT_EXCEEDED parce qu'il dépasse les limites d'une seule image, la propriété maxScale indique la plus grande échelle (scale) qui tient
* `Fonctionnalité` Option format de la méthode host.xlsx.fill, pour choisir le format de sortie (xlsx, xlsm, xls ou ods), prioritaire sur l'extension du chemin de sortie
* `Amélioration` La récupération et le recyclage des images d'analyse caméra ne comptent pas dans la limite de 1024 appels à l'hôte par exécution, de sorte que les longues analyses ne sont pas interrompues pour cette raison
* `Amélioration` Les appels qui suivent la progression et les résultats pendant un enregistrement ou un traitement ne comptent pas dans la limite de 1024 appels à l'hôte par exécution, de sorte que les longs enregistrements ou traitements ne sont pas interrompus pour cette raison
* `Amélioration` Les déclarations TypeScript de host.video / host.audio (générées à partir de celles du plugin Node.js) suivent les options de 3-Slate Studio point par point: les options et résultats de chaque méthode et les champs d'une timeline compose ont des types exacts, que l'éditeur peut suggérer et vérifier; les formes que le plugin n'accepte pas (le format webp de frames, height dans frame / thumbnail, une chaîne dither dans toGif) disparaissent des déclarations, et flip accepte both; sans taille, host.video.record prend une taille par défaut adaptée aux encodeurs H.264 de l'appareil
* `Amélioration` La déclaration TypeScript de host.images.getScreenCaptureOptions comprend désormais les propriétés shared et participants (nécessite AutoJs6 6.8.1 ou ultérieur), qui indiquent si cette exécution partage sa session de capture d'écran avec d'autres scripts, exécutions ou pages web et combien de participants la session compte actuellement
* `Amélioration` Les déclarations TypeScript de host.speech (générées à partir de celles du plugin Node.js) intègrent les nouvelles options et les nouveaux champs de 3-Macaw Speech 1.7.0 (nécessite AutoJs6 6.8.1 ou ultérieur): l'option timestamps de la reconnaissance, de listen et du thenListen de wake avec les mots horodatés (words) des résultats, l'autoYield de wake (céder le micro pendant qu'une autre application enregistre), l'autoYield de host.speech.resident.set et les paused / autoYield que renvoie get, le code d'erreur MICROPHONE_BUSY et les noms de fonctionnalité speechTimestamps, speechPause et speechAutoYield; mettre en pause et reprendre l'activation n'est proposé que dans les scripts AutoJs6, host.speech n'a pas ces membres
* `Amélioration` Dans les applications empaquetées avec AutoJs6 6.8.1 ou ultérieur, host.gallery, host.camera, host.terminal, host.installer, host.plugins.tools et host.yolo ne sont pas disponibles (ces modules ne sont fournis que dans AutoJs6) et se comportent comme dans les scripts AutoJs6: isAvailable renvoie false, terminal.state renvoie 'unavailable', installer.status renvoie {available: false, reason}, installer.authorizer.available et plugins.tools.list / providers renvoient un tableau vide, et les autres méthodes sont rejetées avec PACKAGED_APP_UNAVAILABLE, que le plugin correspondant soit installé ou non sur l'appareil
* `Amélioration` Dans les applications empaquetées avec AutoJs6 6.8.1 ou ultérieur, host.video / host.audio ne peuvent qu'enregistrer et host.files.batchRename ne garde que ses membres d'historique (le traitement et le renommage nécessitent des plugins utilisés uniquement dans AutoJs6), et ils se comportent comme dans les scripts AutoJs6: isAvailable de video / audio renvoie false et cancelAll renvoie 0, batchRename.isAvailable renvoie false, history renvoie un tableau vide, deleteHistory renvoie false, clearHistory renvoie 0, undo est rejeté avec UNDO_UNAVAILABLE, et les autres méthodes sont rejetées avec PACKAGED_APP_UNAVAILABLE, que le plugin correspondant soit installé ou non sur l'appareil
* `Amélioration` Réécriture des instructions affichées dans le Centre des plugins en cinq parties: prise en main, fonctionnalités principales, utilisation dans les scripts, prérequis et questions fréquentes
* `Amélioration` Les liens vers la documentation d'AutoJs6 dans les instructions du Centre des plugins, le README et les commentaires des déclarations TypeScript (host-client.d.mts) pointent désormais vers GitHub Pages (supermonster003.github.io/AutoJs6-Documentation)

# v0.22.0

###### 2026/11/01

* `Fonctionnalité` Bun.file et node:fs peuvent lire et écrire le stockage partagé (comme /sdcard): le plugin déclare désormais "Accès à tous les fichiers", à activer dans les paramètres système; si un script signale EACCES / EPERM pour ce stockage, AutoJs6 affiche une invite permettant d'ouvrir ces paramètres, au plus une fois par exécution, sans modifier l'erreur
* `Fonctionnalité` Les fonctions host util, species, s13n, cvt, fmt, jsox, pinyin et les fonctions globales de données correspondent aux scripts AutoJs6
* `Fonctionnalité` Les membres host colors / Color, files, zip, mime, l'enregistreur de temps, storages et mediainfo correspondent aux scripts AutoJs6; fonctions globales open, Color, axios, dayjs, pangu, cheerio et i18n
* `Fonctionnalité` Les modules host app, shell, shizuku et ShellProcess correspondent aux scripts AutoJs6 et renvoient les résultats sous forme de Promise
* `Fonctionnalité` Les membres host autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build et les extensions de notifications correspondent aux scripts AutoJs6; host.global.install() installe les fonctions système globales et R dans globalThis
* `Fonctionnalité` Les membres host device, sensors et media correspondent aux scripts AutoJs6
* `Fonctionnalité` Les membres host ui, floaty, web, compose, terminal, toast et console correspondent aux scripts AutoJs6, avec affichage des interfaces dans AutoJs6; les nouvelles autorisations terminal.control, floaty.control, floaty.raw et floaty.touch sont nécessaires
* `Fonctionnalité` Les membres host automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector et les écouteurs de touches/toucher de events correspondent aux scripts AutoJs6; les nouvelles autorisations accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control et yolo.control sont nécessaires
* `Fonctionnalité` Les membres host colors.theme, gallery (nécessite 3-Maple Image), files.batchRename (nécessite Batch Rename), speech.speaker, speech.diarize, speech.detectLanguage et speech.tag; les nouvelles autorisations theme.control, gallery.control et batchrename.control sont nécessaires et désactivées par défaut; les applications empaquetées avec une signature indépendante ne peuvent appeler ni 3-Maple Image ni Batch Rename
* `Fonctionnalité` Les objets Flow proposent await() et sync(timeout), qui renvoient des Promise et s'utilisent avec await chain.sync(); dépasser timeout (millisecondes) provoque un rejet TIMEOUT tandis que le flux continue, comme dans les scripts AutoJs6
* `Correctif` Un waitFor de session terminal immédiatement suivi de write pouvait manquer une sortie renvoyée très rapidement et expirer
* `Correctif` Appeler web.cancelFileChooser() juste après chooseFiles() pouvait laisser le sélecteur de fichiers ouvert
* `Correctif` Les chemins relatifs de files.open, files.toFile et zip n'étaient pas résolus depuis le dossier du script, empêchant de trouver les fichiers voisins
* `Correctif` shell.exec pouvait parfois échouer avec ERR_STREAM_DESTROYED pour les commandes terminées très rapidement
* `Correctif` WIDTH / HEIGHT et la mise à l'échelle setScreenMetrics n'utilisaient pas toutes les dimensions de l'écran
* `Amélioration` Nombre maximal d'autorisations de l'hôte par requête porté de 64 à 128
* `Amélioration` Les résultats ocr incluent un objet extras en lecture seule, et les déclarations d'options incluent useOpenCL, mergeLine et d'autres options de reconnaissance
* `Amélioration` Les déclarations de host.speech.models.list incluent updateAvailable et latestVersionCode pour détecter une nouvelle version des modèles installés (nécessite 3-Macaw Speech 1.4.0 ou ultérieur)

# v0.21.0

###### 2026/10/22

* `Fonctionnalité` Contrôle des tâches ai.agent, événements et contexte/résultats des scripts enregistrés pour Node.js, Bun et Workers, avec autorisation explicite des applications empaquetées

# v0.20.0

###### 2026/10/22

* `Fonctionnalité` Génération de texte IA, flux, catalogue de modèles et sessions persistantes pour Node.js, Bun et Workers, avec annulation et consentement par application dans 3-Stone AI

# v0.19.0

###### 2026/10/21

* `Fonctionnalité` Flow within/scope pour Node.js, Bun et les Workers, avec racines de recherche héritées, navigation par boussole, projections typées et surcharges press/swipe/gesture/gestures

# v0.18.0

###### 2026/10/21

* `Fonctionnalité` Clics avancés, défilement, saisie, collecte de listes et attente des événements réels Flow pour Node.js, Bun et Workers, avec préparation des abonnements, validation des instantanés et annulation
* `Correctif` Attentes des événements UI Bun bloquant les autres appels hôte et provoquant une expiration de la vérification asynchrone Flow

# v0.17.0

###### 2026/10/21

* `Fonctionnalité` Chaînes asynchrones flow et attentes de condition/stabilité pour Node.js, Bun et Workers, avec annulation des branches, reprise des étapes et instantanés de l'interface hôte

# v0.16.0

###### 2026/10/21

* `Fonctionnalité` Bun mail.control: Connexions aux comptes mail, messages, pièces jointes et surveillance des boîtes, avec annulation et nettoyage des Workers
* `Correctif` Valeurs tts.control, speech.control et epub.control manquantes dans le type des capacités Bun

# v0.15.0

###### 2026/10/21

* `Fonctionnalité` Bun: Lecture EPUB, export des ressources, recherche et sessions du lecteur avec événements

# v0.14.0

###### 2026/10/20

* `Fonctionnalité` API speech de reconnaissance vocale et de gestion des modèles pour Node.js, Bun et Workers avec WAV/PCM, dictée et activation vocale, installation/importation, synthèse et annulation

# v0.13.0

###### 2026/10/20

* `Fonctionnalité` API de synthèse vocale pour Node.js, Bun et Workers avec requêtes des moteurs et voix, lecture, silence, fichiers audio et événements des tâches

# v0.12.0

###### 2026/10/20

* `Fonctionnalité` Callbacks Java, sous-classes générées et chargement JAR/DEX pour Node.js, Bun et Workers, avec retours Promise, appels de la superclasse et libération en fin de session

# v0.11.0

###### 2026/10/20

* `Fonctionnalité` Interopérabilité Java/Android pour Node.js, Bun et Workers, avec constructeurs et membres publics, tableaux, valeurs long exactes, surcharges explicites et handles Context

# v0.10.0

###### 2026/10/19

* `Fonctionnalité` Objets Android pour Node.js, Bun et les Workers, avec Paint, ColorStateList, couleurs du thème et URI FileProvider
* `Fonctionnalité` API persistantes de calendrier et IntentTask pour Node.js et Bun, avec tâches quotidiennes, hebdomadaires, mensuelles, annuelles, ponctuelles, différées et de diffusion

# v0.9.0

###### 2026/10/19

* `Fonctionnalité` Commandes de périphérique et dialogues pour Bun et les Workers Node.js, avec luminosité, volume et nettoyage indépendant des fenêtres

# v0.8.0

###### 2026/10/19

* `Fonctionnalité` Événements et notifications hôtes pour Bun et les Workers Node.js, avec nettoyage indépendant des abonnements et notifications

# v0.7.0

###### 2026/10/19

* `Fonctionnalité` Shell hôte avec flux, autorisation Shizuku et nettoyage des processus pour Bun, Node.js et les Workers

# v0.6.0

###### 2026/10/19

* `Fonctionnalité` Mesures et abonnements aux capteurs pour Bun et les Workers Node.js, avec annulation et libération automatique des écouteurs

# v0.5.0

###### 2026/10/19

* `Fonctionnalité` API hôtes database/sqlite pour Bun et les Workers Node.js, avec requêtes paramétrées, transactions et persistance

# v0.4.0

###### 2026/10/19

* `Fonctionnalité` API Bun de fichiers et de stockage persistant, avec autorisations distinctes et stockage partagé avec Node.js

# v0.3.0

###### 2026/10/19

* `Fonctionnalité` API Bun pour accessibilité, applications et presse-papiers alignées sur Node.js, avec autorisations distinctes et applications empaquetées

# v0.2.14

###### 2026/10/18

* `Fonctionnalité` Adaptateur de partage ecran WebView, capture audio par service de premier plan et enregistrement camera natif en arriere-plan pour Node.js/Bun et Node Worker

# v0.2.13

###### 2026/10/18

* `Fonctionnalité` Flux audio et video WebView getUserMedia/MediaRecorder, attente des Promise de page, demandes explicites de permissions multimedia Android et cycle de vie des Worker

# v0.2.12

###### 2026/10/18

* `Fonctionnalité` Bun: Capture vidéo WebView et enregistrement audio AAC/M4A au premier plan, avec options média, délais configurables et nettoyage des fichiers temporaires

# v0.2.11

###### 2026/10/18

* `Fonctionnalité` Bun: Capture photo WebView en pleine résolution, sélection de fichiers et dossiers, lecture des octets et téléchargements blob/data vers les emplacements choisis
* `Fonctionnalité` Configuration timeoutMs des projets Bun pour les interactions photo et fichiers, y compris les applications empaquetées

# v0.2.10

###### 2026/10/18

* `Fonctionnalité` Bun: Téléchargements HTTP(S) WebView, sélection de fichiers système et rappels WebViewClient/WebChromeClient asynchrones avec règles natives de navigation et de ressources

# v0.2.9

###### 2026/10/18

* `Fonctionnalité` Bun: Chargement WebView et résultats JavaScript, panneaux Drawer, navigation et menus Toolbar, pages ViewPager et événements natifs asynchrones

# v0.2.8

###### 2026/10/18

* `Fonctionnalité` Bun prennent en charge les formulaires et interfaces XML courants, les propriétés View asynchrones, les affectations ordonnées, la reprise après erreur

# v0.2.7

###### 2026/10/18

* `Fonctionnalité` Bun prennent en charge les handles View propres à une exécution, les fabriques AndroidView asynchrones, les conteneurs XML Compose, les applications empaquetées
* `Fonctionnalité` Bun Runtime prend en charge les projets Bun signés indépendamment, avec des capacités hôtes explicites et un Runtime Kit compatible avec Compose

# v0.2.6

###### 2026/10/18

* `Fonctionnalité` Client explicite des API de l'hôte avec Pinyin/Pinyin4j, conversion des coordonnées en temps réel et commandes de console, déclarations TypeScript et autorisations par capacité (hôte AutoJs6 compatible requis)
* `Fonctionnalité` Conversions OpenCC et API courantes d'image via le client hôte, avec lecture des pixels, encodage, transformations, recherche de couleurs et libération des images par exécution; accès aux fichiers de l'hôte soumis à une autorisation séparée désactivée par défaut
* `Fonctionnalité` Bun propose la capture écran avec autorisation distincte, consentement Android, nettoyage après expiration/annulation et nouvelle demande
* `Fonctionnalité` Bun screenRecorder produit des MP4 H.264 avec audio AAC du microphone, des applications ou mixé et captures pendant la vidéo, avec autorisations audio distinctes et nettoyage après annulation
* `Fonctionnalité` Bun images prend en charge les filtres avancés, la conversion des couleurs, les recherches multicolores, les cercles, les mesures de similarité et les URL
* `Fonctionnalité` Bun images prend en charge SIFT/ORB avec coordonnées de scène, géométrie ObjectFrame et handles Mat/caractéristiques propres à chaque exécution
* `Fonctionnalité` Bun images prend en charge la quantification PNG et la compression avec mesures de qualité/mémoire, résultats binaires et sortie par descripteur de fichier
* `Fonctionnalité` Bun UI et Compose prennent en charge les interfaces natives, composants de données, états réactifs et événements, avec autorisations distinctes et fermeture automatique
* `Correctif` Le client de coordonnées interprétait un premier argument undefined explicite comme une requête de dimensions sans argument ou une coordonnée nulle
* `Amélioration` Les icônes du centre de plugins utilisent les tailles, positions, images claires et sombres et fonds circulaires réglés dans Icon Studio, avec les sources et paramètres permettant de les reproduire
* `Amélioration` Les icônes des informations d'application Android utilisent les illustrations et les fonds clairs et sombres d'Icon Studio, en conservant les images transparentes du centre de plugins et les choix du lanceur

# v0.2.5

###### 2026/09/20

* `Note` Le plugin officiel exige toujours Android 13 (API 33) ou version ultérieure
* `Correctif` Avertissements de lecture SDK XML v4 avec AGP 9.1 et contrôles d'alignement natif des APK déclenchés par erreur lors de l'assemblage des tests unitaires JVM, avec les plugins de compilation partagés 1.8.3
* `Amélioration` Archive la vérification des actifs APK/source publiés de v0.2.4 et l'acceptation de l'APK final signé dans quatre environnements sur les octets finaux de la publication: mises à niveau sur place depuis la v0.2.3 publiée sur Sony API 33 arm64 et Xiaomi API 35 universal, installations neuves sur Redmi API 33 arm64 et un AVD x86_64 API 33, chacune passant 11/11 groupes avant et après force-stop (le onzième groupe est le pont de capacités dynamiques avec un broker dans le même processus); aucun appareil 16 KiB n'était disponible et les charges du runtime sont inchangées depuis v0.2.2; la balise publiée n'est pas réécrite et la compatibilité Android/16 KB n'est pas étendue

# v0.2.4

###### 2026/09/16

* `Fonctionnalité` M7 seconde partie: le pont de capacités pour les appels dynamiques à l'exécution et les deux premières capacités dynamiques `ui.toast` / `device.info`. Lorsque l'hôte place `hostCapabilityBridgeVersion = 1`, `hostCapabilityBroker` (un IBinder) et `hostCapabilities` (les ID de capacité accordés) dans la requête runScript, le plugin ouvre un socket unix par exécution dans son répertoire de cache privé (variable d'environnement `AUTOJS6_HOST_BRIDGE_SOCKET`); les scripts envoient `GET /v1/info` et `POST /v1/<ID de capacité>` via `fetch(url, { unix })` (requêtes JSON jusqu'à 64 KiB, résultats jusqu'à 256 KiB, au plus 1024 appels par exécution, 4 en cours, 10 s par appel) et le plugin les relaie par l'AIDL oneway `IBunHostCapabilityBroker`, en n'acceptant que les rappels de l'UID hôte pour cette exécution. Les codes d'erreur du pont (INVALID_REQUEST 400, NOT_GRANTED 403, UNKNOWN_CAPABILITY 404, PAYLOAD_TOO_LARGE 413, TOO_MANY_REQUESTS/QUOTA_EXCEEDED 429, HOST_UNAVAILABLE 503, TIMEOUT 504, INTERNAL 500) n'apparaissent que dans les réponses JSON; les codes d'erreur terminaux de runScript sont inchangés et le Bundle terminal gagne `hostBridgeDelivered` et `hostCalls`; le socket et chaque appel en attente sont fermés à la fin de l'exécution. Clé de capacité `SUPPORTS_HOST_CAPABILITY_BRIDGE`, AAR du contrat partagé désormais de 22437 bytes; les hôtes qui n'offrent pas le pont ne voient aucun changement
* `Amélioration` Autorisation du réseau local sous Android 17 intégrée au parcours activation et aux paramètres du plugin, sans page du lanceur; sans autorisation, le plugin reste désactivé et le démarrage automatique est silencieux
* `Amélioration` Archiver les vérifications des APK et sources publiés avec v0.2.3 et la validation des APK finaux signés dans cinq environnements sur les octets finaux publiés : mise à niveau par-dessus la v0.2.2 publiée sur Sony API 33 arm64 et Xiaomi API 35 universal, installation neuve sur Redmi API 33 arm64, un AVD x86_64 API 33 et un Samsung SM-A566B API 36 arm64 natif à pages de 16 KiB, chacun avec 10/10 groupes avant et après force-stop (le dixième groupe est l'instantané des informations de l'hôte) ; le tag publié n'est pas réécrit et la compatibilité Android/16 KB n'est pas étendue
* `Amélioration` Cibler Android 17 (SDK 37) avec des autorisations réseau local propres au plugin et une aide à la récupération

# v0.2.3

###### 2026/09/16

* `Fonctionnalité` Première capacité hôte de M7: un instantané en lecture seule des informations de l'hôte. Quand l'hôte envoie `hostInfoVersion = 1` et `hostInfo` (nom du paquet, versionDate et languageTag facultatifs) dans la requête runScript, le plugin vérifie que le paquet appartient à l'UID de l'appelant Binder, résout lui-même la version de l'hôte via PackageManager, écrit les faits hôte/plugin/exécution sous forme de JSON d'au plus 16 KiB dans `autojs6/host-info.json` du répertoire d'exécution (hors de `project`, supprimé avec l'exécution) et l'indique au script par la variable d'environnement `AUTOJS6_HOST_INFO_FILE`; le Bundle terminal gagne `hostInfoDelivered`. Capacité `SUPPORTS_HOST_INFO`; le préfixe d'environnement `AUTOJS6_` est réservé au plugin (une requête hôte qui l'utilise est rejetée avec INVALID_REQUEST), et un paquet usurpé ou une version inconnue sont rejetés avant le démarrage de Bun. L'AAR du contrat partagé passe à 14073 bytes; les hôtes qui n'offrent pas l'instantané se comportent exactement comme avant
* `Amélioration` Archiver les vérifications des APK et sources publiés avec v0.2.2 et la validation des APK finaux signés dans quatre environnements : mise à niveau par-dessus la v0.2.0 publiée sur Sony API 33 arm64 et Xiaomi API 35 universal, installation propre sur Redmi API 33 arm64 et sur un AVD x86_64 API 33, chacun avec 9/9 groupes avant et après force-stop ; sans réécrire le tag publié ni étendre la compatibilité Android ou 16 KB
* `Amélioration` Vérifier l'aller-retour réel d'un projet entre l'hôte et le plugin avec un AutoJs6 compilé localement depuis son master (7c31269cc) et le plugin v0.2.2 x86_64 publié sur un AVD API 33 : un projet project.json avec imports relatifs et JSON, un projet TypeScript package.json et un fichier isolé de contrôle qui échoue toujours de manière fermée ; la publication de l'hôte lui-même reste à faire
* `Amélioration` Compléter les preuves de la version v0.2.2 par l'acceptation de l'APK final signé sur du matériel arm64 natif à pages de 16 KiB : l'APK arm64-v8a publié a été installé à neuf sur Samsung SM-A566B (API 36, Remote Test Lab), a réussi 9/9 groupes avant et après force-stop avec les octets installés liés à l'actif de la version, puis a été désinstallé ; l'enregistrement couvre désormais cinq environnements
* `Amélioration` Répéter l'aller-retour réel d'un projet entre l'hôte et le plugin sur deux appareils ARM64 natifs avec le même hôte AutoJs6 compilé localement (master 7c31269cc) et le plugin v0.2.2 arm64-v8a publié : Samsung SM-A566B (API 36, pages de 16 KiB) et Redmi 22120RN86C (API 33) ont chacun exécuté le projet project.json deux fois, le projet TypeScript package.json une fois et le fichier isolé de contrôle, tous avec le résultat attendu ; la publication de l'hôte reste la décision de l'utilisateur
* `Amélioration` Exécuter la suite d'instrumentation avec les deux nouveaux tests (instantané livré et vérifié seulement s'il est offert, globals de l'hôte échouant par ReferenceError) sur Redmi 22120RN86C (API 33) et Samsung SM-A566B (API 36, pages de 16 KiB), OK (17 tests) sur chacun, et réaliser sur les deux appareils un aller-retour de l'instantané entre hôte et plugin avec un hôte AutoJs6 compilé localement (master d9b4033bd plus attachHostInfo) et le plugin release 0.2.3 local: les lancements fichier unique et projet project.json lisent les faits hôte/plugin/exécution vérifiés, le script ne voit aucun instantané après révocation de l'autorisation de l'hôte et le reçoit à nouveau après restauration, et l'hôte a été restauré à l'APK d'origine de l'utilisateur; consigné dans docs/compatibility/2026-09-16-m7-host-info-snapshot

# v0.2.2

###### 2026/09/15

* `Fonctionnalité` Ajoute l'exécution de projets multi-fichiers via des archives d'espace de travail (M6) : le contrat partagé reçoit les clés de requête workspaceArchiveVersion, workspaceEntryPoint, workspaceMaxEntries et workspaceMaxBytes ainsi que la capacité SUPPORTS_WORKSPACE_ARCHIVE, et runScript déploie atomiquement un instantané ZIP borné dans l'espace de travail privé de l'exécution avant de lancer le fichier d'entrée avec le projet comme répertoire de travail. Règles : chemins relatifs uniquement, rejet des chemins de traversée, absolus, à barre oblique inverse, à deux-points ou à caractères de contrôle, détection des doublons insensible à la casse et à la forme Unicode, contrôle des conflits fichier/répertoire, au plus 16384 entrées, 64 Mio décompressés et 16 Mio par fichier, validation du point d'entrée et nettoyage à l'annulation ; seuls des fichiers réguliers et des répertoires sont créés, et les hôtes sans cette clé conservent le chemin à source unique inchangé. Nécessite un hôte qui empaquette le répertoire du projet ; la modification du moteur AutoJs6 est préparée en parallèle et pas encore publiée
* `Correctif` Lit les membres de l'archive source du projet via un nom d'archive relatif afin que la vérification exacte de la source du superviseur par le vérificateur de Release fonctionne aussi avec GNU tar sous Windows ; la CI et les ressources publiées sont inchangées
* `Correctif` Corriger la fuite de descripteurs au rechargement watch expérimental lorsque close_range échoue: marquer les FD réels CLOEXEC avant exec avec le repli borné existant et arrêter si la préparation reste incomplète. Conserver stdio, IPC explicite et le traitement des signaux. Les contrôles GCC/Clang sur les sources complètes couvrent exec réel, FD élevés, limites strictes réduites et erreurs injectées; consigner séparément les nouveaux builds natifs et les suites Android inchangées. Préserver les échecs historiques, les binaires officiels et les limites de distribution
* `Correctif` Corriger la vérification des anciens candidats JSC expérimentaux après une mise à jour des sources Bun: lier l'archive de compilation complète et immuable tout en conservant les contrôles stricts des entrées actuelles pour les nouvelles compilations
* `Correctif` Correction de la livraison prématurée des signaux bloqués en attente pendant les attentes epoll Android expérimentales: conserver le masque de l'appelant et maintenir l'exclusion existante de epoll_pwait2. Les régressions GCC/Clang compilent la fonction complète originale et corrigée; les nouvelles compilations natives et les tests appareils inchangés sont consignés séparément, en conservant les échecs des onze correctifs et les limites du support officiel. Les suites inchangées passent deux fois dans cinq environnements natifs à pages de 4 KiB: 330/330 sondes et 80/80 tests Binder. Deux échecs de démarrage ART sur API 28 sont archivés séparément; la troisième tentative avec les mêmes APK passe les deux tours. La validation Samsung ARM64 du nouveau code est terminée pour ces suites fixes; le rebase JSC est enregistré séparément
* `Correctif` Résultat historique des onze correctifs: Correction de la livraison prématurée de SIGSYS en attente lors du spawn Android expérimental: le parent conserve le masque de l'appelant, seul l'enfant autorise le traitement pendant sa préparation, et le chemin existant d'entrée dans le cgroup est utilisé lorsque SIGSYS est bloqué. Les régressions GCC/Clang couvrent la fonction de production complète et les échecs témoins de l'ancien code; les preuves du nouveau code restent distinctes des validations historiques et du support officiel. Le suivi sur appareil conserve le signal au retour de spawn, mais le délivre encore pendant l’attente asynchrone; les registres et le masque epoll lus sans modification identifient le prochain blocage, et la validation complète des 33 sondes échoue toujours
* `Correctif` Permettre une nouvelle tentative à la demande après 30 secondes en cas d'échec temporaire du contrôle de disponibilité, partager les contrôles concurrents et limiter chaque flux de sortie à 4 KiB. Ajouter les diagnostics API, ABI, étape, identité du runtime, code de sortie et nouvelle tentative en conservant les résumés traduits; signaler les signaux déduits sans modifier les binaires natifs ni les limites de prise en charge
* `Correctif` Corrige le sondage pidfd Android expérimental lorsque le premier spawn asynchrone démarre avec SIGSYS bloqué, en préservant le masque appelant et les signaux en attente via le repli waiter existant. Le runtime à dix correctifs réussit les 31 sondes inchangées (310/310) et les huit tests Binder complets (80/80) dans cinq environnements natifs 4 KiB. Les preuves de fin de compilation indiquent explicitement les codes de sortie originaux perdus; le premier échec de démarrage ART est archivé séparément. Le rebase JSC et Release restent à valider pour ces nouveaux binaires; les binaires officiels sont inchangés
* `Correctif` Corriger l'arrêt de JavaScriptCore expérimental au démarrage sur x86_64 natif 16 KiB en recompilant le WebKit épinglé avec des réglages explicites de grandes pages, JIT et allocateurs puis en rééditant les liens de Bun: deux passages Binder réussissent sur les AVD 4 KiB et 16 KiB (32/32). Les binaires officiels et leur garde 4 KiB restent inchangés; la validation Release est distincte
* `Amélioration` Ajouter quatre modes TLS/IPv6 hors ligne fixes via le service Binder de production: TLS 1.2/1.3, rejet du certificat et du nom d'hôte, HTTPS vérifié et IPv6 TCP/UDP/HTTP. Lier les certificats publics de test, les sources exactes, les APK et les UID des deux paquets; conserver les comptes existants et les limites de publication
* `Amélioration` Ajouter quatre modes API hors ligne fixes via le service Binder de production: fichiers et surveillance de répertoire, DNS local par instance, TCP binaire avec fermeture partielle et HTTP avec redirection/lecture en flux/annulation. Lier les sources exactes, les APK et les UID des deux paquets; conserver les échecs, les comptes des suites existantes et les limites de publication
* `Amélioration` Ajouter un diagnostic distinct conservant l'ordre des sept modes de charge, l'arrêt anticipé DFG et les assertions. Enregistrer des données bornées par profil avant de relancer les erreurs, vérifier les sources exactes et les UID des deux paquets, sans modifier les résultats historiques ni les comptes de compatibilité
* `Amélioration` Ajouter un diagnostic distinct et borné des piles complètes et des appelants intégrés avec des contrôles fixes de la correspondance PC. Conserver la charge intensive et le seuil d'origine, vérifier les options finales du profiler, garder la première pile complète par classe avec les omissions dues aux limites d'octets, et contrôler séparément les appelants et les décisions du compilateur sans ajouter de validation de compatibilité
* `Amélioration` Ajouter une comparaison bornée du mappage PC pour les échantillons JSC: réutiliser exactement les quatre phases, vérifier les options finales et conserver les décisions d'inlining, les niveaux réels d'exécution et la sortie 1. Inverser l'ordre au second tour sans modifier les tests initiaux, limites, binaires ou garanties de prise en charge
* `Amélioration` Ajouter un diagnostic JSC fixe en quatre phases pour le redémarrage et la remise à zéro des données, avec un contrôle explicite sans exécution de la fonction cible et une sortie 1. Conserver témoins, horodatages et preuves UID brutes sans modifier les tests initiaux ni prétendre reproduire la panne historique
* `Amélioration` Ajouter un diagnostic DFG indépendant et borné avec durées par capture, appels, répartition des frames et compteurs d'optimisation. Conserver les sorties pour échantillons insuffisants et les preuves exactes des sources, APK et UID sans modifier le test de pression initial, ses limites, le runtime ou les comptes de compatibilité
* `Amélioration` Ajouter un guide pour libérer l’espace des caches de compilation et des émulateurs retirés, tout en conservant la provenance du runtime, les artefacts de test et les journaux d’échec
* `Amélioration` Verrouillage séparé du candidat JSC à grandes pages avec treize correctifs: deux nouvelles compilations propres de Bun conservent le code de sortie réel 0, des binaires complets identiques et 21 entrées inchangées. Réutilisation des bibliothèques JSC indépendantes et ICU; liaison séparée des nouveaux APK et des régressions Binder/sept modes de charge, sans transférer les validations historiques ni élargir la publication
* `Amélioration` Ajout de captures SIGABRT bornées en lecture seule aux diagnostics watch/reload fixes, en conservant les signaux et les budgets. Seize observations avec/sans traçage sur ARM64 natif API 28/31 réalisent 32 rechargements et capturent 24 SIGSYS ordinaires; paquets et UID nettoyés. La cause de l’arrêt API 28 initial non reproduit reste ouverte, sans nouvelle validation de compatibilité
* `Amélioration` Ajouter une régression fixe watch/reload en modes native/TRAP sans modifier le runtime à douze correctifs ni les 33 sondes initiales. Quatre appareils ARM 64 avec pages 4 KiB réussissent 264/264 sondes initiales, mais 14/16 nouveaux modes échouent, révélant 28 fuites de descripteurs sur 32 rechargements. Le contrôle natif Sony 5.15 réussit et le TRAP forcé échoue. Conserver trois lots APK liés aux sources et les corrections initiales du validateur, vérifier le nettoyage des paquets et UID, et garder ouverts la correction native, la compatibilité étendue et Release
* `Amélioration` Terminer la régression Samsung API 32 à douze correctifs sur SM-F936U / ARM64 natif / 4 KiB: les sondes inchangées passent 66/66 et toute la suite Binder 16/16 en deux tours. Les trois APK du lot API 36 sont réutilisés; 40 points de contrôle du signal en attente et 12 observations de processus enfants passent. Les paquets sont supprimés, les trois UID sans processus vérifiés et le serveur ADB privé fermé sans action sur les AVD. Les deux validations Samsung de ces suites fixes sont terminées; sept environnements de base totalisent 462/462 sondes et 112/112 Binder. La couverture élargie, la charge et Release restent ouverts
* `Amélioration` Valider le runtime à douze correctifs inchangé sur Samsung SM-A566B / API 36 / ARM64 natif / pages matérielles de 16 KiB: deux tours passent les 33 sondes (66/66) et toute la suite Binder (16/16). Quatre modes de signal en attente préservent 40 points de contrôle et 12 observations de processus enfants avant une livraison par appelant. Les mêmes APK sont réutilisés sans nouvelle compilation native, les trois UID sont vérifiés après désinstallation et le serveur ADB privé est fermé sans action sur les AVD. Six environnements de base totalisent 396/396 sondes et 96/96 Binder; ARM64 API 32, la couverture élargie et Release restent ouverts
* `Amélioration` Valider le candidat JSC à grandes pages avec douze correctifs sur x86_64 natif et API 36 avec des pages utilisateur de 4 KiB et 16 KiB: les tests Binder inchangés passent 32/32 et les modes de charge fixes 28/28 avec une paire APK liée à 83 entrées. Conserver séparément la première interruption du service par manque de mémoire; la reprise complète avec les mêmes APK passe sans modifier les réglages ni les limites. Vérifier les deux UID après nettoyage et distinguer émulation x86, base Samsung et validation de publication
* `Amélioration` Lier un candidat JSC à grandes pages avec douze correctifs à deux nouvelles compilations Bun identiques, avec codes de sortie réels conservés et 21 entrées de compilation inchangées. Réutiliser exactement les bibliothèques JSC indépendantes originales et ICU, conserver les candidats historiques et relier Binder isolé au nouveau verrou de source. Le scénario de pression, son validateur et ses limites restent inchangés; les validations des appareils et de Release restent distinctes
* `Amélioration` Ajouter des tests fixes de spawn avec SIGSYS en attente et un traçage indépendant. Les deux nouveaux modes échouent deux fois sur ARM64 natif avec API 28/31, tandis que les 31 cas initiaux passent; huit traces confirment la livraison anticipée de SI_TKILL. Archiver les échecs, les liens sources/APK et le nettoyage sans modifier les binaires natifs ni élargir la compatibilité annoncée
* `Amélioration` Traduire les résumés d'erreurs dans les dix langues, conserver les codes stables et les détails techniques bornés, et générer l'aide sur l'activation, Android, les délais et la limite de sortie à partir des mêmes ressources Android. Afficher les refus de taille de page mis en cache dans la langue actuelle et préserver les caractères Unicode entiers lors de la troncature des diagnostics
* `Amélioration` Ajouter une matrice générée des preuves de compatibilité avec un index complet des sources, les empreintes des archives et des contrôles CI de dérive; conserver les résultats par runtime, appareil et suite, y compris les échecs et diagnostics préliminaires, sans nouvelle validation sur appareil ni extension de la prise en charge officielle
* `Amélioration` Valider le nouveau candidat x86 à grandes pages avec dix correctifs sur API 36, avec des pages utilisateur de 4 KiB et 16 KiB: Binder inchangé réussit 32/32 et les modes de pression fixes 28/28 avec une même paire APK liée à 77 entrées. Archiver les octets, résultats bruts et nettoyages séparément des preuves historiques; le mode x86 16 KiB reste émulé sur des pages noyau de 4 KiB, sans validation Release ni de performances
* `Amélioration` Lier séparément un candidat JSC grandes pages à dix correctifs, avec deux compilations Bun propres identiques, les vrais codes de sortie conservés et les entrées JSC réutilisées exactes. Les outils Binder isolés utilisent le nouveau verrou lié aux sources; les binaires historiques et officiels sont conservés, et les validations appareil et Release restent distinctes
* `Amélioration` Ajouter un guide de dépannage en chinois avec un script minimal, des vérifications symptôme/cause/action et des consignes de rapport limité; le relier aux dix langues du README sans modifier les capacités du runtime
* `Amélioration` Termine la régression Samsung du runtime à dix correctifs inchangé: ARM64 natif API 32 / 4 KiB et API 36 / 16 KiB réussissent chacun deux séries de 31 sondes (62/62) et deux séries complètes de huit tests Binder (16/16), avec des APK identiques sur les deux appareils. Sept environnements natifs totalisent 434/434 sondes et 112/112 Binder. Lie les preuves de source, APK et nettoyage sans recompiler le code natif ni utiliser les AVD; le rebase JSC, la matrice élargie et Release restent ouverts
* `Amélioration` Ajouter un observateur SIGSYS de test indépendant: quatre échecs sur ARM64 natif avec API 28 identifient directement pidfd_open, avec des échecs identiques sans traçage et des contrôles réussis sur API 31. Lier les preuves brutes, conserver l'échec initial de l'outil et vérifier la transmission des signaux, le rejet des altérations et le nettoyage; ce diagnostic ne valide ni nouveau runtime, ni Binder, ni Release
* `Amélioration` Ajouter deux tests fixes de spawn asynchrone avec SIGSYS bloqué sans changer les 29 définitions initiales ni les octets natifs: quatre environnements natifs 4 KiB réussissent 248/248, mais Sony API 28 échoue deux fois dans chacun des nouveaux modes avec le code 159 (58/62 au total). Conserver les quatre échecs dans une archive stricte distincte et laisser la validation de compatibilité ouverte; nettoyer les paquets, processus UID et AVD de cette session, sans nouvelle acceptation Binder, 16 KiB ou Release
* `Amélioration` Compléter la couverture ARM64 native 16 KiB des quatre modes de limite dure des FD sur Samsung SM-A566B / API 36: le même APK et les 29 sondes inchangées passent deux tours (58/58), dont huit cas avec close_range natif et repli après TRAP forcé. Vérifier l'absence de processus UID après désinstallation sans intervenir sur les AVD; sept environnements totalisent 406/406. Sans reconstruction native, nouveau test Binder ni validation Release
* `Amélioration` Valider Samsung Galaxy Z Fold4 SM-F936U avec API 32 / Android 12L effectif, ARM64 natif et pages de 4 KiB: deux tours valident la suite Binder existante (16/16) et les 29 sondes applicatives inchangées (58/58), dont les huit cas de limite dure. Lier exactement APK, sources et preuves brutes, supprimer les trois paquets de test et vérifier l'absence de processus UID sans intervenir sur les AVD. Les binaires restent inchangés; les nouveaux cas ARM64 natif 16 KiB, la matrice étendue et la validation Release restent ouverts
* `Amélioration` Ajout de quatre sondes Android de limite dure des FD sans modifier les 25 définitions ni les octets du runtime: deux tours de 29/29 dans cinq environnements natifs 4 KiB (290/290), dont 40 cas de limite dure. Vérification de CLOEXEC au démarrage et des deux API spawn après abaissement des limites souple/dure à 128, sans changer celles de l'application et du supervisor. Preuves brutes liées, paquets de test désinstallés et AVD de cette session arrêté; FD 70000, nouveaux cas natifs 16 KiB et validation Release restent ouverts
* `Amélioration` Ajouter une validation de charge JSC bornée et distincte sur API 36 x86_64: sept modes hors ligne passent deux fois avec des pages utilisateur de 4 KiB et de 16 KiB émulées (28/28), avec des échantillons réels LLInt/Baseline/DFG/FTL, GC, Wasm et 64 sorties normales de workers. Les mêmes APK passent aussi la suite Binder inchangée (32/32). Consigner séparément les mappings noyau de 4 KiB, conserver les résultats préliminaires et nettoyer les appareils de test propres; les binaires natifs, le support stable et les critères Release restent inchangés
* `Amélioration` Compléter la validation native x86_64 / 4 KiB sur API 29 et 32: deux passages par environnement ajoutent 32/32 tests Binder et 100/100 sondes applicatives inchangées, complétant la couverture Binder x86 des API 28-32. Ajouter un archivage strict des rapports bruts, sources et preuves de nettoyage; conserver les preuves historiques, laisser ARM64 API 32 et Release en attente, et fermer uniquement les deux AVD démarrés pour cette exécution
* `Amélioration` Ajouter un plugin de test facultatif dans un paquet distinct réutilisant le service de production et les huit tests Binder complets avec Bun à neuf correctifs: deux passages réussissent dans neuf environnements natifs (144/144), dont ARM64 16 KiB; conserver les liens APK/sources et les preuves de nettoyage sans élargir le support stable
* `Amélioration` Ajouter une sonde CLI fixe hors ligne pour lchmod/fchmodat2 interne sans modifier les binaires ni les 24 sondes initiales: les 25 passent deux fois dans six environnements natifs (300/300), dont ARM64 16 KiB. Vérifier les permissions, les liens répétés, no-follow, EIO ignoré et le passage par SIGSYS avec nettoyage borné des threads; conserver les premiers échecs du harnais, supprimer les paquets de test et fermer l'AVD lancé. Binder expérimental complet et Release restent à valider
* `Amélioration` Valider Bun expérimental à neuf correctifs sur Samsung ARM64 natif / API 36 / 16 KiB avec le même APK et les 24 sondes inchangées: 48/48 sur deux passages, 48 assertions de chemins réussies et 12 requêtes de sortie refusant la sentinelle; désinstaller le paquet de test sans processus UID restant ni démarrage ou arrêt d'AVD. Binder expérimental complet, Release et x86_64 16 KiB restent à valider
* `Amélioration` Vérification à la compilation de l'alignement des pages de 16 KB des bibliothèques natives 64 bits, avec contrôle du contrat manifest et rapports JSON
* `Dépendance` Aligner le plugin en ligne platform-versions sur la version 1.8.0 fixée par le dépôt, sans modifier native-alignment
* `Dépendance` Relève compileSdk à 37 afin que le plugin puisse consommer l'AAR partagé bun-runtime-api de la build 5280 de l'hôte AutoJs6, dont les métadonnées exigent le SDK de compilation 37 ; minSdk 33 et targetSdk 36 restent inchangés

# v0.2.1

###### 2026/09/10

* `Note` Version de développement non encore publiée; le plugin officiel exige toujours Android 13 (API 33) ou version ultérieure
* `Correctif` Préserver le service expérimental des répertoires statiques sans openat2 grâce à un repli MIT verrouillé relatif aux descripteurs: fixer les composants, résoudre les liens internes, refuser les liens hors racine et magiques, borner le parcours et gérer les erreurs et les FD; accès Bun.file/node:fs, moteur officiel et minimum Android 13 inchangés
* `Correctif` Corriger le repli Linux spawn FD du runtime expérimental avec un correctif MIT verrouillé: énumérer les descripteurs réels par syscall directs et tampon fixe sur la pile, traiter les FD dépassant les limites souples/dures abaissées et l'ancien plafond 65536, et échouer avant exec si l'isolation est incomplète; ajouter des régressions vfork/exec, erreurs, symboles et témoins avec l'ancienne implémentation sans modifier Bun officiel ni le minimum Android 13
* `Correctif` Corriger le repli CLOEXEC au démarrage de Bun expérimental avec un patch MIT verrouillé: parcourir les descripteurs ouverts sans plafonner leurs numéros, préserver les fd 0-3 et quitter si le marquage échoue; ajouter des tests natifs des erreurs et limites et séparer la vérification des entrées de l'acceptation du runtime, sans modifier le runtime officiel ni le minimum Android 13
* `Correctif` Corriger le nettoyage après expiration, annulation et dépassement de sortie dans le plugin officiel avec un superviseur verrouillé en lecture seule: escalade de SIGTERM ignoré vers SIGKILL, attente de la fin du processus Bun direct et vidage de la sortie préservée; Bun 1.4.0 et le minimum Android 13 restent inchangés
* `Correctif` Corriger la terminaison de la sonde isolée de Bun modifié en compilant le wrapper partagé SupervisedProcess et en embarquant le superviseur verrouillé; lier sources, outils et superviseur dans les reçus de schéma 2 et garder les lecteurs de sortie ouverts jusqu'à la terminaison
* `Amélioration` Valider le repli des répertoires avec deux compilations propres identiques par ABI et les mêmes 24 tests deux fois dans cinq environnements natifs de 4 KiB (240/240): les 60 assertions de sortie auparavant en échec refusent la sentinelle, le service normal reste utilisable. GCC/Clang et GCC ASan/UBSan passent; paquets et AVD nettoyés. Échecs historiques conservés; ARM64 natif 16 KiB, Binder complet et publication restent à valider
* `Amélioration` Référence précédente en échec (a260ef308): Ajouter un 24e test de confinement des répertoires openat2 sans modifier le runtime expérimental: cinq environnements natifs à pages de 4 KiB obtiennent deux fois 23/24. Les 230 observations initiales passent, mais 10 nouveaux échecs enregistrent 60 lectures d'une sentinelle synthétique hors de la racine configurée via des liens relatifs, absolus et magiques. Archiver la validation en échec sans assouplir les assertions; aucun plantage, blocage ni processus résiduel du UID de test, et l'AVD démarré est arrêté. La correction native reste à faire
* `Amélioration` Corriger l'audit de fchmodat2: sys::lchmod interne utilise la constante majuscule SYS_FCHMODAT2, tandis que les deux exports publics lchmod de node:fs sous Android sont absents lors des 10 passages. Aucun repli interne de liaison des exécutables de paquets ni installation de dépendances n'a été exécuté; conserver le rapport historique et maintenir la distribution bloquée
* `Amélioration` Étendre à 23 tests la suite de syscalls du runtime expérimental inchangé : cinq environnements natifs à pages de 4 KiB passent deux fois (230/230), dont 60 observations TRAP vers ENOSYS et 16 replis de copie/attente contrôlés par EIO ; exclure explicitement quatre cas API 28 limités par le noyau ou la politique des preuves de parcours des branches, préserver les assertions et preuves historiques, puis nettoyer les paquets de test et l'AVD démarré. Les matrices complètes syscalls/Binder et les nouveaux tests natifs 16 KiB restent ouverts
* `Amélioration` Valider la correction de spawn dans six environnements natifs: les 20 mêmes tests passent deux fois sur arm64 API 28/31/33/35 et x86_64 API 33 (4 KiB), ainsi que Samsung arm64 API 36 (16 KiB), soit 240/240; les deux ABI sont reproductibles sur deux builds propres, les 36 cas de terminaison forcée passent, les paquets de test sont supprimés et l'AVD lancé est arrêté. Les anciens échecs sont conservés; la validation complète de Binder expérimental et la publication restent ouvertes
* `Amélioration` Valider l'exécution ARM64 native avec pages de 16 KiB sur Samsung Remote Test Lab SM-A566B (API 36): l'APK de développement v0.2.1 arm64 uniquement avec Bun officiel et superviseur verrouillé réussit les 8 tests Binder deux fois, avec redémarrage, empreintes installées et 10 cas de terminaison forcée; archiver les liens exacts source/APK/journaux et désinstaller les tests, en gardant séparées les validations Release et x86_64
* `Amélioration` Ancienne référence en échec (c240d6c68): Consigner le runtime expérimental inchangé sur le même appareil ARM64 natif de 16 KiB à 19/20 deux fois: close_range natif, marquage au démarrage et cycle de vie passent, mais la fuite spawn connue avec TRAP forcé et RLIMIT_NOFILE abaissé demeure; préserver les deux échecs sans annoncer une validation complète de Binder expérimental ou du runtime
* `Amélioration` Ancienne référence en échec (c240d6c68): Étendre la suite expérimentale à 20 tests avec abaissement de RLIMIT_NOFILE: quatre appareils arm64 natifs (API 28/31/33/35) obtiennent deux fois 18/20 et un AVD x86_64 natif sous API 33 deux fois 19/20, tous avec des pages de 4 KiB. Les 180 observations initiales passent toujours; 18 nouveaux échecs montrent que les deux API de spawn transmettent fd 256 après réduction de la limite souple à 128. Archiver échecs, restauration des limites et nettoyage sans changer le runtime ni annoncer le défaut corrigé
* `Amélioration` Documenter les options ARM64 avec pages de 16 KiB sur Windows x64: VMware et WSL seuls ne fournissent pas Android ARM64 natif; distinguer l'émulation système complète et proposer les appareils Samsung distants de 16 KiB via RDB/ADB, sous réserve de disponibilité et de permissions réelles, sans annoncer une nouvelle validation sur appareil
* `Amélioration` Résultat précédent de 18 tests: Ajouter cinq tests FD/SIGSYS et valider le correctif de démarrage: quatre appareils arm64 natifs (API 28/31/33/35) et un AVD x86_64 natif sous API 33 réussissent 18/18 deux fois, soit 180/180; les deux compilations propres de chaque ABI sont identiques octet par octet. Conserver les rapports précédents à 17/18 sans modifier le runtime officiel ni le minimum Android 13; Binder expérimental complet et exécution native sur pages de 16 KB restent à valider
* `Amélioration` Lier les sources du superviseur, les instructions de compilation avec NDK fixe et les empreintes par ABI dans le schéma 2 de corresponding-source, avec contrôle exact des fichiers sources archivés et sans modifier les ressources v0.2.0
* `Amélioration` Ajouter un constructeur d'APK isolé réservé aux tests et un lanceur ciblant explicitement un appareil pour Bun modifié reproductible, avec vérification exacte des sources/APK/runtime, signature de test temporaire et rapports machine bornés
* `Amélioration` Réussir les 13 tests de processus applicatif deux fois sur des appareils arm64 natifs avec API 28, 31, 33 et 35: 24 cas ignorant SIGTERM lors du délai, du dépassement de sortie ou de l'annulation après disponibilité confirment la fin du fils et du superviseur et le nettoyage du répertoire; conserver le rapport d'échec initial 10/12 sans revendiquer un Binder expérimental complet ni élargir le support Android
* `Amélioration` Archiver les vérifications des APK et sources publiés avec v0.2.0 et les validations des paquets signés sur appareils, sans réécrire le tag publié ni étendre la compatibilité Android ou 16 KB
* `Dépendance` Mettre à jour le plugin de compilation en ligne autojs6-platform-versions de 1.7.3 vers 1.7.4 et synchroniser la version exigée par le dépôt

# v0.2.0

###### 2026/09/08

* `Note` Cette version abaisse la configuration minimale d'Android 14 à Android 13 (API 33); les versions Android 9 à 12L (API 28 à 32) restent non prises en charge tant qu'un runtime Bun corrigé n'a pas passé la validation de portabilité
* `Correctif` Renforcer la vérification des fichiers de Release: comparer directement la taille et le SHA-256 de l'archive WebKit aux valeurs verrouillées et accepter les différents formats de sortie d'apksigner
* `Correctif` Identifier l'ABI du runtime installé à partir du SHA-256 du payload épinglé plutôt que de l'ordre d'itération de la table ABI, et faire exécuter au préchauffage un test JavaScript minimal afin de rejeter un runtime inutilisable avant le démarrage des scripts utilisateur
* `Correctif` Rejeter le runtime officiel x86_64 incompatible avant le lancement du processus lorsque Android utilise des pages supérieures à 4 KiB, après avoir isolé l'échec au plafond de 4 KiB du JavaScriptCore épinglé, en remplaçant un abort Bun déterministe par un diagnostic borné
* `Amélioration` Abaisser la configuration minimale: le payload Android officiel épinglé de Bun 1.4.0 est conservé et le plancher de prise en charge est assoupli d'Android 14 (API 34) à Android 13 (API 33), couvrant davantage d'appareils
* `Amélioration` Identifier la cause racine des échecs sur les anciennes versions: depuis Android 13 le seccomp du système autorise le raw syscall `close_range` invoqué par Bun, tandis qu'un échec sur appareil réel en API 31 prouve que les API 28 à 32 exigent de corriger Bun lui-même, un simple changement de manifest ne suffisant pas
* `Amélioration` Préparer la future prise en charge d'Android 9+: un plan de correctifs du code source de Bun rejouable avec précision (6 correctifs) est établi et les entrées de build sont verrouillées (NDK et conteneur épinglés, 22 dépendances actives d'Android release); ce travail établit une voie expérimentale séparée et ne modifie pas le runtime officiel inclus dans les paquets actuels
* `Amélioration` Renforcer les contrôles de qualité des paquets: chaque APK Debug et Release vérifie le ZIP alignment de 16 KB, le contenu ABI exact ainsi que la taille et le SHA-256 du payload Bun épinglé, et les octets du payload installé sont contrôlés sur un appareil de test Android 13
* `Amélioration` Durcir la chaîne d'approvisionnement: les octets exacts de 19 archives sources de Bun et de 17 téléchargements de toolchain sont épinglés, 181 entrées d'intégrité Cargo et 172 du registre Bun sont inventoriées, et un materializer refusant l'écrasement ainsi qu'une prévérification de build double ABI protégée par la porte `buildReady` sont ajoutés
* `Amélioration` Enrichir la bibliothèque d'exemples prêts à copier et à exécuter avec des cas commentés de fetch réseau, de fichiers dans l'espace de travail privé, de streaming stdout/stderr et de types TypeScript; ajouter une porte documentaire qui impose la directive `"bun";` en première ligne et les limites de source unique sans installation
* `Amélioration` Valider l'exécution 16 KB sur un AVD Android 16 (API 36) avec PAGE_SIZE=16384 imposé: l'APK mono-ABI `arm64-v8a` réussit les 5 tests d'instrumentation Binder via `libndk_translation`, tandis que le payload `x86_64` natif s'interrompt avec le code 134 même pour un script minimal; la prise en charge générale des pages 16 KB n'est donc pas revendiquée
* `Amélioration` Clore la partie Cargo de la chaîne d'approvisionnement expérimentale Android 9+: verrouiller et matérialiser les 181 archives crates.io (26 354 160 octets), générer une source de répertoire vérifiée par checksums et prouver que la version figée de Cargo charge tout le workspace Bun avec `--locked --offline` et un `CARGO_HOME` vide; ce résultat couvre uniquement les entrées Cargo et ne clôt pas à lui seul les autres entrées de build
* `Amélioration` Clore la partie registre Bun de cette chaîne: résoudre 172 références du lock en 125 archives npm Linux x64 uniques (31 498 870 octets), reconstruire un cache minimal depuis les tarballs verrouillés et réussir les trois installations frozen dans le conteneur Ubuntu figé, réseau désactivé et cache en lecture seule; `esbuild@0.21.5` est la seule dépendance avec un postinstall approuvé
* `Amélioration` Achever la porte de build reproductible du runtime patché sans le distribuer: verrouiller 155 archives hôte `.deb` (422 223 096 octets) dans une image OCI reproductible, étendre la clôture Cargo à 206 archives uniques, effectuer deux builds propres sans réseau des deux ABI 64 bits avec des résultats identiques octet par octet, puis verrouiller les audits ELF en Node pur; les sondes shell directes API 28 et 31 réussissent, tandis que les portes APK et processus applicatif restent ouvertes
* `Amélioration` Implémenter des assets de Release vérifiables pour les sources correspondantes: séparer les sources des APK dans le même Release; empaqueter les sources Bun/WebKit/JSC exactes, 19 archives native, 206 Cargo et 125 npm, avec patches, instructions de build/relink et avis public de licences; fractionner les gros assets à 1,9 Go, lier les octets APK/runtime/source par un manifest lisible par machine et SHA256SUMS, puis publier le draft seulement après concordance des SHA-256 GitHub; ceci atteste une vérification technique automatisée, pas une approbation juridique
* `Dépendance` Ajouter le runtime Kotlin Parcelize afin que R8 en Release conserve la classe partagée du contrat Parcelable

# v0.1.0

###### 2026/09/01

* `Note` Première version: chaque exécution traite un seul fichier de script autonome; les fonctions intégrées d'AutoJs6, le pont Java, les projets multifichiers et les imports relatifs ne sont pas encore disponibles
* `Fonctionnalité` Ajouter le moteur `bun` autonome: placez `"bun";` sur la première ligne d'un script pour exécuter JavaScript et TypeScript avec l'executable Android officiel de Bun 1.4.0; la commande réelle est `bun run --no-install <source>` et les dépendances ne sont jamais installées automatiquement
* `Fonctionnalité` Renvoyer la sortie en temps réel: stdout et stderr sont diffusés par fragments bornés via oneway Binder callback, et le résultat final ne rapporte que le statut et le diagnostic, sans le flux de sortie complet
* `Fonctionnalité` Exécution contrôlable: les scripts s'exécutent dans le processus isolé du plugin `:bun_runtime`, avec annulation explicite, timeout par défaut de 60 secondes, consultation des informations du runtime et prewarming
* `Fonctionnalité` Fournir les payloads Android 64 bits officiels pour `arm64-v8a` et baseline `x86_64`, ainsi que des paquets mono-ABI et `universal`
* `Fonctionnalité` Offrir l'expérience plugin complète: découverte du plugin, activation protégée par permission (Wake), métadonnées PluginInfo complètes et documentation utilisateur en 10 langues
* `Amélioration` Adopter un contrat Binder versionné transférant la source par ParcelFileDescriptor, avec une limite de 16 MiB pour la source et de 8 MiB pour la sortie combinée
* `Amélioration` Lancer Bun depuis le répertoire read-only de native library d'Android et vérifier la taille, le SHA-256 et les propriétés ELF des archives release épinglées et des binaires empaquetés
* `Amélioration` Vérifier que les deux executables empaquetés ont un PT_LOAD alignment d'au moins 16 KB, tout en documentant honnêtement que le test dans un environnement Android réel en 16 KB n'est pas encore achevé
* `Amélioration` Générer le README, les instructions du centre de plugins et le changelog intégré à partir de sources JSON validées, avec des contrôles CI pour le build, le Markdown et les artefacts du runtime
* `Amélioration` Fixer le minimum provisoire à Android 14 (API 34): sur un appareil réel en API 31 le syscall `close_range` de Bun est tué par seccomp avec `SIGSYS`, un appareil Sony en API 33 a réussi de façon inattendue sans prouver la portabilité, et les tests aller-retour Binder JS et TS ont réussi sur un appareil réel en API 35
