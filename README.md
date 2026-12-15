# Scrapbook Portfolio

Un portfolio en français inspiré des albums photo, avec des onglets pastel, des projets en Polaroid et un éditeur local. Construit avec React, TypeScript et Vite.

![Illustration du modèle](public/erp.webp)

## Commencer

1. Créez votre propre dépôt avec **Use this template** si cette option est disponible, ou téléchargez le ZIP et décompressez-le.
2. Installez [Node.js](https://nodejs.org/) 22.13 ou supérieur (version 24 recommandée).
3. Dans un terminal ouvert dans le dossier contenant package.json, exécutez les deux commandes suivantes.

```sh
npm ci
npm run dev
```

Ouvrez l’adresse **http://127.0.0.1:5173** ou le port affiché par Vite. Conservez le terminal ouvert. Pour arrêter le serveur, utilisez Ctrl+C.

## Créer votre portfolio

- Dans **Personnaliser**, choisissez **Modifier mon profil**. Indiquez votre nom, votre activité, votre formation, votre ville, une photo, une biographie et votre parcours. Les coordonnées sont facultatives. Utilisez des liens complets avec https://.
- Choisissez **Ajouter un projet**. Saisissez un titre et une description, puis des technologies séparées par des virgules. Ajoutez un lien vers votre dépôt ou votre démo et choisissez une des cinq illustrations ou importez une image.
- Le crayon permet de modifier une fiche. La corbeille demande confirmation.
- **Enregistrer** écrit sur votre ordinateur. Les données visibles vont dans `portfolio.json`, y compris les photos importées et compressées. Les brouillons restent dans `.drafts.json`, ignoré par Git. Conservez une copie privée de ce fichier si vous changez de machine. Ne l’ajoutez jamais manuellement au dépôt.
- Utilisez une seule fenêtre d’édition à la fois. Pour modifier le JSON manuellement, arrêtez le serveur puis relancez-le. Les images du dossier public sont référencées par leur nom, par exemple `cube.webp`.
- Les fichiers du dépôt public et leur historique sont consultables par tous. Ne mettez ni secret ni coordonnées privées dans le profil. Passer un ancien projet en brouillon ne retire pas les anciennes versions de Git.

## Vérifier la version destinée aux visiteurs

```sh
npm test
npm run build
npm run preview
```

Ouvrez l’adresse indiquée. La version construite dans `dist/` est statique et sans bouton de gestion. Elle fonctionne aussi dans un sous-dossier. Aucun compte externe ou serveur de données n’est requis. Rien ne se publie automatiquement.

## Partager ce modèle sur GitHub

Pour proposer le modèle, gardez le profil générique et la liste de projets vide. Créez un dépôt vide, puis envoyez le contenu de ce dossier. Le fichier package.json doit être à la racine du dépôt. Dans les paramètres généraux du dépôt, activez **Template repository**. Chaque personne pourra alors créer sa propre copie avec **Use this template**. Précisez les conditions de réutilisation que vous souhaitez accorder avant diffusion.

Pour publier votre propre portfolio sur un hébergement statique, utilisez le contenu de `dist/` après compilation. Pour GitHub Pages avec un processus de compilation, utilisez `npm ci`, puis `npm run build` et choisissez `dist` comme dossier à déployer. Le dépôt source seul ne constitue pas un site compilé.

## Organisation

| Fichier | Rôle |
| --- | --- |
| portfolio.json | Profil et projets visibles |
| public/ | Photos et illustrations générées pour le modèle |
| src/main.tsx | Interface et formulaires |
| src/globals.css | Couleurs, dossiers et mise en page |
| vite.config.js | Sauvegarde locale et chemins relatifs |
| content.js | Validation et séparation des brouillons |
| content.test.js | Tests automatisés |

Les polices Caveat et DM Sans sont fournies par Fontsource. Les icônes proviennent de Lucide. Le serveur de développement est réservé à votre ordinateur. Ne l’exposez pas sur Internet.
