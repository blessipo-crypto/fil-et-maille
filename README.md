# Fil & Maille

**Version actuelle : 1.1.1** (2026-12-29) — affichée en pied de page de l'application (« Fil & Maille v1.1.1 »). Interface pêche contrastée validée par Phil : accueil riche en images, cartes illustrées, boutons modernes en relief 3D doux, mode sombre pastel pêche-prune par défaut. 1.1.1 : clés YouTube, Ravelry et Gemini masquées et protégées par défaut quand elles sont enregistrées, rappelables volontairement (afficher, copier, modifier), reverrouillées au changement d’onglet, confirmation avant suppression. Correctif 1.0.2 conservé : quitter l'onglet Création coupe le calque caméra AR.

Règle de version : à chaque publication, incrémenter `APP_VERSION` dans `index.html` (source unique du badge), aligner `CACHE_VERSION` dans `sw.js` sur le même numéro (`fil-et-maille-vX.Y.Z`, pour forcer le rafraîchissement du cache PWA), et mettre à jour cette ligne.

Hub francophone tricot et crochet, en un seul fichier HTML : catalogue de points et patrons, vidéos FR, Ravelry FR, Jacquard, Granny Square, traducteur d’abréviations EN ⇄ FR, calculateurs, nuancier de laines, décodeur de patron, scanner caméra, carnet/favoris, compteurs de rangs, échantillon, mensurations et assistant vocal « Maître Fil ».

## Lancer l’application

Ouvrez `index.html` dans un navigateur moderne, ou publiez ce dossier avec GitHub Pages.

Pour la caméra, le micro et l’installation PWA, servez le fichier en `https://` ou en `http://localhost` plutôt qu’en `file://`.

## Clés API et identifiants

Cette version propre ne contient **aucune clé API ni aucun identifiant intégré**.

- **YouTube Data API v3** : optionnelle. Sans clé, les recherches s’ouvrent directement sur YouTube FR. Avec votre propre clé Google Cloud, les résultats s’affichent dans l’application.
- **Gemini / Google AI Studio** : optionnelle, pour Maître Fil, l’analyse photo et certaines transcriptions. Sans clé, les conseils locaux et les outils d’atelier restent disponibles.
- **Ravelry Developer** : optionnels. Sans identifiants, la recherche pré-filtrée en français s’ouvre sur Ravelry. Avec vos identifiants, l’API est interrogée dans l’application.

Les clés et identifiants saisis sont stockés uniquement dans le navigateur de l’utilisateur (`localStorage`). Ils ne doivent jamais être commités dans Git, collés dans une issue, ni partagés en capture d’écran. Les exports HTML générés par l’application retirent les champs sensibles.

## Sécurité avant publication

- Ne jamais remettre de clé par défaut dans le code client : tout ce qui est livré au navigateur est lisible.
- Si une clé a déjà été partagée dans un fichier, un dépôt ou une capture, la régénérer côté fournisseur.
- Pour une distribution publique avec clés partagées, passer par un petit proxy serveur qui garde les secrets hors du navigateur.

## Feuille de route proposée

1. Version propre sans secrets, prête à pousser.
2. ~~PWA réellement hors-ligne~~ : fait — manifeste statique, icônes PNG, service worker (voir ci-dessous). Reste à terme : dépendances locales plutôt que CDN mis en cache.
3. Accessibilité et mobile : libellés lecteurs d’écran, focus clavier, zones tactiles, contrastes.
4. Découpage progressif du fichier unique en modules testables, sans casser l’usage en un fichier.
5. Enrichissement du catalogue et des outils d’atelier.

## PWA installable et hors-ligne

Servi en `https://` (par exemple GitHub Pages) ou en `http://localhost`, le dossier est une vraie PWA :

- `manifest.webmanifest` + icônes PNG (`icons/`, dont une version *maskable* et l'icône iOS) ;
- `sw.js` (service worker) : après une première visite, l'application s'ouvre et fonctionne hors-ligne — catalogue, outils, carnet et compteurs compris. Les polices et icônes CDN sont mises en cache au fil de l'eau ;
- les appels API (YouTube, Gemini, Ravelry) ne sont **jamais** mis en cache : ils contiennent les clés personnelles de chaque utilisatrice ou utilisateur, et demandent de toute façon une connexion.

Ouvert en `file://` (le fichier unique téléchargé depuis l'application), le service worker ne peut pas s'enregistrer : l'application reste utilisable en ligne, sans installation ni hors-ligne. Pour publier une mise à jour, incrémenter `CACHE_VERSION` dans `sw.js`.

## Icônes PWA

Le premier push public utilise `icons/icon.svg`. Les icônes PNG 192/512, maskable et Apple peuvent être ajoutées ensuite via l’interface GitHub, puis référencées dans `manifest.webmanifest`, `index.html` et `sw.js` pour une installation PWA optimale.

## Usage sur PC Windows

Le plus simple pour un usage familial sur Windows : ouvrir l’adresse GitHub Pages dans Edge ou Chrome, puis installer l’application depuis le menu du navigateur (« Installer Fil & Maille » ou « Applications » → « Installer ce site en tant qu’application »). L’icône peut ensuite être épinglée au Bureau ou à la barre des tâches.

En https, le navigateur peut demander les autorisations caméra et micro. Le prénom optionnel de Maître Fil, les clés API personnelles, les favoris et les compteurs restent stockés localement dans le navigateur de l’utilisatrice ou de l’utilisateur ; ils ne sont pas dans le code publié.

Alternative tout locale : utiliser le lanceur `.bat` intégré pour servir l’application en `http://localhost:8080`, ce qui autorise aussi caméra et micro, mais les mises à jour sont alors manuelles.
