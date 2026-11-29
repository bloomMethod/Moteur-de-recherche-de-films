# 🎬 Cinéfilo

**Cinéfilo** est un moteur de recherche de films qui permet de rechercher des titres, de découvrir leurs affiches et de parcourir les résultats grâce à une pagination.

Le projet utilise l'API [OMDb (The Open Movie Database)](https://www.omdbapi.com/) pour récupérer les informations des films.

[Visiter Cinéfilo](https://bloommethod.github.io/Moteur-de-recherche-de-films/)

## ✨ Fonctionnalités

- 🔎 Recherche de films par titre.
- ⌨️ Lancement d'une recherche avec la touche `Enter`.
- 🎞️ Affichage des affiches, des titres et des années de sortie.
- 📄 Pagination des résultats avec les boutons précédent et suivant.
- ⚠️ Gestion des recherches sans résultats.
- 🖼️ Gestion des affiches indisponibles.
- ✨ Animation d'apparition des cartes de films.
- 📱 Interface responsive adaptée aux petits écrans.

## 🛠️ Technologies utilisées

- **HTML5** – Structure de l'application.
- **CSS3 / SCSS** – Mise en page, styles modulaires et design responsive.
- **BEM** – Convention de nommage des classes CSS pour organiser les composants.
- **JavaScript (Vanilla JS)** – Gestion des événements, manipulation du DOM et appels API.
- **OMDb API** – Récupération des données des films.
- **Jest** – Tests automatisés des fonctions JavaScript.
- **npm** – Gestion des dépendances et des scripts du projet.

## 🏗️ Architecture du projet

Le projet est organisé en plusieurs modules afin de séparer les responsabilités et de faciliter la maintenance.

### SCSS

Les styles sont répartis en plusieurs catégories :

- `abstracts/` – Variables, mixins et fichiers d'index.
- `base/` – Styles de réinitialisation.
- `layout/` – Navigation, section principale et pied de page.
- `components/` – Recherche, catalogue, cartes de films et pagination.

La compilation SCSS génère le fichier `css/styles-new.css`, utilisé par l'application.

### JavaScript

Le code JavaScript est réparti en modules :

- `api.js` – Gestion des requêtes vers l'API OMDb.
- `movies.js` – Traitement des données des films et calcul du nombre de pages.
- `pagination.js` – Fonctions de navigation entre les pages.
- `main.js` – Point d'entrée de l'application et gestion de l'interface.

## 📁 Structure du projet

```text
Moteur-de-recherche-de-films/
│
├── __tests__/
│   ├── api.test.js
│   ├── movies.test.js
│   └── pagination.test.js
│
├── css/
│   ├── styles.css
│   └── styles-new.css
│
├── img/
│   └── movies.jpg
│
├── js/
│   ├── api.js
│   ├── main.js
│   ├── movies.js
│   ├── pagination.js
│   └── script-v1.js
│
├── scss/
│   ├── abstracts/
│   │   ├── _variables.scss
│   │   ├── _mixins.scss
│   │   └── _index.scss
│   ├── base/
│   │   └── _reset.scss
│   ├── components/
│   │   ├── _search.scss
│   │   ├── _catalog.scss
│   │   ├── _movie-card.scss
│   │   └── _pagination.scss
│   ├── layout/
│   │   ├── _navigation.scss
│   │   ├── _hero.scss
│   │   └── _footer.scss
│   └── styles.scss
│
├── index.html
├── jest.config.js
├── package.json
├── package-lock.json
└── README.md
```

**Remarque :** `styles.css` est conservé comme ancienne version de référence. L'application utilise actuellement `styles-new.css`. De même, `script-v1.js` est conservé comme ancienne version du JavaScript ; le fichier utilisé par l'application est `main.js`.

## 🧹 Fichiers ignorés par Git

Le projet inclut un fichier `.gitignore` afin d'exclure du suivi Git les fichiers qui ne doivent pas être versionnés.

Les éléments ignorés comprennent :

- `node_modules/` – Dépendances installées avec npm.
- `.env` et `.env.*` – Fichiers de configuration pouvant contenir des informations sensibles.
- Fichiers de logs générés par npm.
- Fichiers système tels que `.DS_Store` et `Thumbs.db`.

Le fichier `package-lock.json`, les sources SCSS et les fichiers CSS nécessaires au déploiement sont conservés dans le dépôt.

## 🚀 Installation et utilisation

### 1. Cloner le dépôt

```bash
git clone https://github.com/bloomMethod/Moteur-de-recherche-de-films.git
```

### 2. Accéder au dossier du projet

```bash
cd Moteur-de-recherche-de-films
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Configurer l'API OMDb

Vérifiez que votre clé API est correctement configurée dans `js/api.js`.

### 5. Lancer l'application

Ouvrez `index.html` avec un serveur local, par exemple l'extension Live Server de VS Code.

### 6. Compiler les styles SCSS

```bash
npm run sass
```

Cette commande surveille les fichiers SCSS et génère automatiquement `css/styles-new.css` lorsque des modifications sont détectées.

## 🧪 Tests automatisés

Le projet utilise **Jest** pour vérifier le bon fonctionnement des principales fonctions JavaScript.

Les tests couvrent :

- Le traitement des résultats de recherche.
- Le calcul du nombre total de pages.
- La navigation entre les pages.
- Les requêtes API et la gestion des erreurs HTTP.

Pour lancer les tests :

```bash
npm test
```

Le projet dispose actuellement de **15 tests automatisés**, répartis dans trois suites de tests.

## 🔑 API

Ce projet utilise l'API [OMDb](https://www.omdbapi.com/).

Pour obtenir votre propre clé API :

1. Rendez-vous sur [www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx).
2. Demandez une clé API.
3. Configurez votre clé dans le fichier `js/api.js`.

**Remarque de sécurité :** la clé API utilisée dans une application front-end est accessible depuis le navigateur. Pour un projet destiné à la production, il est recommandé d'utiliser un serveur intermédiaire afin de protéger cette clé.

## 🎨 Design

Cinéfilo possède une interface sombre et minimaliste, avec des accents dorés, pensée pour offrir une expérience agréable aux amateurs de cinéma.

## 👨‍💻 Auteur

Projet personnel réalisé dans le cadre du développement web front-end.