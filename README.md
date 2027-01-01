# DeWebNer : mes logiciels

Le site de présentation des logiciels Windows de Jean-Jacques, construit avec
[Docusaurus 3](https://docusaurus.io/) et hébergé sur
[Wasmer Edge](https://wasmer.io/).

- **Page d'accueil** : présentation et liens vers les downloads.
- **Logiciels** : le catalogue complet, avec aperçu de chaque logiciel.
- **Confidentialité** : comment chaque logiciel traite vos données.

## Logiciels publiés

| Logiciel | Description | Liens |
| --- | --- | --- |
| [MediaFTP](https://github.com/dewebner/MediaFTP) | Médiacenter FTP/FTPS pour Windows | [Microsoft Store](ms-windows-store://pdp/?productid=9N0B6B407HW2) · [GitHub](https://github.com/dewebner/MediaFTP/releases/latest) |
| [JobTrace](https://github.com/dewebner/JobTrace) | Suivi de recherche d'emploi | [GitHub](https://github.com/dewebner/JobTrace/releases/latest) |
| [PrépaLive](https://github.com/dewebner/PrepaLive) | Logistique de préparation de commandes (en développement) | [GitHub](https://github.com/dewebner/PrepaLive) |
| [Solio](https://github.com/dewebner/solio) | Gestion pour entrepreneur individuel | [GitHub](https://github.com/dewebner/solio) |

## Structure

```
docs/          une page de documentation par logiciel (sidebars.ts les ordonne)
src/pages/     accueil, catalogue, confidentialité
src/components/Catalogue.tsx   rendu des fiches, alimenté par src/logiciels-data.ts
src/css/custom.css             thème sobre (palette LinkedIn)
static/img/    logos et captures d'écran
```

Pour ajouter un logiciel : ajoutez un bloc dans `src/logiciels-data.ts`, une section dans
`src/pages/confidentialite.tsx` et un identifiant dans `sidebars.ts`.

## Developper en local

```bash
npm install
npm run dev     # http://localhost:3000
```

Autres scripts :

```bash
npm run build   # build de production dans build/
npm run serve   # sert le build sur http://localhost:3000
npm run typecheck
```

## URL du site

Le sitemap, les flux RSS/Atom et les liens canoniques ont besoin de l'adresse publique du
site. Elle est lue dans la variable d'environnement `SITE_URL`, avec la valeur de repli
définie dans `docusaurus.config.ts` :

```bash
SITE_URL=https://dewebner-mes-logiciels.wasmer.app npm run build
```

Sans cette variable, `build/` ne contient pas de `sitemap.xml`, et les
liens canoniques pointent vers `http://localhost:3000`.

## Notes Wasmer

- Wasmer reconstruit le site à chaque push sur `main` et sert le contenu de `build/`.
- Les dépendances sont verrouillées dans `package-lock.json` : après toute modification de
  `package.json`, lancez `npm install` et commitez le fichier de verrouillage mis à jour.
- `src/starter-ui.js` est une copie générée de l'UI partagée du starter Wasmer. Ne la
  modifiez pas à la main : utilisez `node scripts/sync-starter-ui.mjs` depuis la racine
  du dépôt d'origine.
